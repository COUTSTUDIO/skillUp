import { useCallback, useState } from 'react';
import { createOrder, verifyPayment } from '../services/paymentService';
import { loadRazorpay } from '../utils/loadRazorpay';

/**
 * status: 'idle' | 'creating' | 'paying' | 'verifying'
 * pay(courseId) runs: create order -> Razorpay checkout -> verify -> onSuccess
 */
export default function usePayment({ onSuccess } = {}) {
  const [status, setStatus] = useState('idle');
  const [error, setError] = useState('');

  const pay = useCallback(
    async (courseId, prefill = {}, enrollmentDetails = {}) => {
      setError('');
      setStatus('creating');

      try {
        const loaded = await loadRazorpay();
        if (!loaded) throw new Error('Could not load Razorpay. Check your connection and try again.');

        const order = await createOrder(courseId, enrollmentDetails);
        setStatus('paying');

        const checkout = new window.Razorpay({
          key: order.keyId,
          order_id: order.orderId,
          amount: order.amount,
          currency: order.currency,
          name: 'SkillUp',
          description: order.courseTitle,
          prefill,
          theme: { color: '#0b123d' },

          handler: async (response) => {
            setStatus('verifying');
            setError('');
            try {
              await verifyPayment({
                razorpayOrderId: response.razorpay_order_id,
                razorpayPaymentId: response.razorpay_payment_id,
                razorpaySignature: response.razorpay_signature,
              });
              setStatus('idle');
              onSuccess?.();
            } catch (verifyError) {
              setStatus('idle');
              setError(
                `Payment received but verification failed (${verifyError.message}). ` +
                  `Do not pay again — contact support with payment ID ${response.razorpay_payment_id}.`,
              );
            }
          },

          modal: {
            // User closed the popup without paying.
            ondismiss: () => setStatus((current) => (current === 'verifying' ? current : 'idle')),
          },
        });

        // Razorpay lets the user retry inside the popup, so only show the message.
        checkout.on('payment.failed', (event) => {
          setError(event.error?.description || 'Payment failed. Please try again.');
        });

        checkout.open();
      } catch (payError) {
        setStatus('idle');
        setError(payError.message);
      }
    },
    [onSuccess],
  );

  return { pay, status, error, isBusy: status !== 'idle' };
}

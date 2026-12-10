import { apiRequest } from '../../../api';

export function createOrder(courseId, enrollmentDetails) {
  return apiRequest('/payments/create-order', {
    method: 'POST',
    credentials: 'include',
    body: JSON.stringify({ courseId, ...enrollmentDetails }),
  });
}

export function verifyPayment({ razorpayOrderId, razorpayPaymentId, razorpaySignature }) {
  return apiRequest('/payments/verify', {
    method: 'POST',
    credentials: 'include',
    body: JSON.stringify({ razorpayOrderId, razorpayPaymentId, razorpaySignature }),
  });
}

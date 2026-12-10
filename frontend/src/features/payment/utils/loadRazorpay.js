const SCRIPT_URL = 'https://checkout.razorpay.com/v1/checkout.js';
let loadPromise;

export function loadRazorpay() {
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    return Promise.resolve(false);
  }

  if (window.Razorpay) return Promise.resolve(true);
  if (loadPromise) return loadPromise;

  loadPromise = new Promise((resolve) => {
    const existing = document.querySelector(`script[src="${SCRIPT_URL}"]`);
    const script = existing || document.createElement('script');

    const finish = (loaded) => {
      script.removeEventListener('load', onLoad);
      script.removeEventListener('error', onError);
      if (!loaded) loadPromise = null;
      resolve(loaded);
    };
    const onLoad = () => finish(Boolean(window.Razorpay));
    const onError = () => finish(false);

    script.addEventListener('load', onLoad, { once: true });
    script.addEventListener('error', onError, { once: true });

    if (!existing) {
      script.src = SCRIPT_URL;
      document.body.appendChild(script);
    }
  });

  return loadPromise;
}

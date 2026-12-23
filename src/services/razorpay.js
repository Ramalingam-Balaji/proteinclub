/**
 * Razorpay Checkout for family kit orders.
 *
 * The customer chooses UPI, card, net banking or wallet inside Razorpay's
 * own window, so the website has no payment-method step and never sees card
 * or bank details.
 *
 * TODAY (no key set): openRazorpayCheckout returns "demo" and the page shows
 * a test window (DemoPaymentModal) instead. No money moves.
 *
 * TO GO LIVE:
 *   1. Put the key id in .env:   VITE_RAZORPAY_KEY_ID=rzp_test_xxx (or rzp_live_xxx)
 *      Only the key id goes in the website. The key secret stays on the server.
 *   2. Backend KT3 POST /orders/{id}/pay creates a Razorpay order with the
 *      secret and returns its id: pass it as `razorpayOrderId` below.
 *   3. Backend KT6 checks razorpay_signature (and the payment.captured
 *      webhook) before marking the order paid. The browser's success
 *      callback alone is not proof of payment.
 */

const SCRIPT_URL = "https://checkout.razorpay.com/v1/checkout.js";
export const RAZORPAY_KEY_ID = import.meta.env.VITE_RAZORPAY_KEY_ID || "";
export const isRazorpayLive = Boolean(RAZORPAY_KEY_ID);

let scriptPromise = null;

/** Loads Razorpay's checkout.js once. */
export function loadRazorpayScript() {
  if (typeof window !== "undefined" && window.Razorpay) return Promise.resolve(true);
  if (!scriptPromise) {
    scriptPromise = new Promise((resolve, reject) => {
      const script = document.createElement("script");
      script.src = SCRIPT_URL;
      script.async = true;
      script.onload = () => resolve(true);
      script.onerror = () => {
        scriptPromise = null;
        reject(new Error("Could not load Razorpay. Check your internet connection and try again."));
      };
      document.body.appendChild(script);
    });
  }
  return scriptPromise;
}

/**
 * Opens Razorpay for an order. Returns "opened" when the real window opened,
 * or "demo" when no key is set (the caller then shows the test window).
 * onSuccess receives { paymentId, razorpayOrderId, signature }.
 */
export async function openRazorpayCheckout({ order, razorpayOrderId, onSuccess, onDismiss }) {
  if (!isRazorpayLive) return "demo";
  await loadRazorpayScript();

  const rzp = new window.Razorpay({
    key: RAZORPAY_KEY_ID,
    amount: Math.round(order.pricing.total * 100), // in paise
    currency: "INR",
    name: "EatProtein",
    description: `${order.item.name} × ${order.pricing.quantity}`,
    ...(razorpayOrderId ? { order_id: razorpayOrderId } : {}),
    prefill: { name: order.contact.name, email: order.contact.email, contact: order.contact.phone ? `+91${order.contact.phone}` : "" },
    notes: { order_number: order.number },
    theme: { color: "#006B63" },
    handler: (response) =>
      onSuccess({
        paymentId: response.razorpay_payment_id,
        razorpayOrderId: response.razorpay_order_id || "",
        signature: response.razorpay_signature || "",
      }),
    modal: { ondismiss: () => onDismiss?.(), confirm_close: true },
  });
  rzp.open();
  return "opened";
}

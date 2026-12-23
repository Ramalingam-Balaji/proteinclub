/**
 * Family kit orders (website checkout).
 *
 * Demo only: addresses and orders are kept in this browser's localStorage
 * through proteinClubStore, like the rest of the Protein Club module.
 * Replace these functions with the backend APIs when they exist:
 *   KT1 GET  /kits/family            -> the offer (price, MRP)
 *   KT2 POST /orders                 -> createKitOrder
 *   KT3 POST /orders/{id}/pay        -> Razorpay order id (see services/razorpay.js)
 *   KT4 GET  /orders/{id}            -> fetchKitOrder / tracking
 *   KT6 POST /webhooks/payment       -> the server marks the order paid
 * Card, UPI and bank details are entered on the payment gateway's own page,
 * never in this website's forms, so nothing sensitive is stored here.
 */
import { clone, makeId, readStore, updateStore, wait } from "./proteinClubStore";

export const MAX_KIT_QTY = 5;

export const INDIAN_STATES = [
  "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chhattisgarh", "Delhi", "Goa", "Gujarat", "Haryana",
  "Himachal Pradesh", "Jammu and Kashmir", "Jharkhand", "Karnataka", "Kerala", "Ladakh", "Madhya Pradesh",
  "Maharashtra", "Manipur", "Meghalaya", "Mizoram", "Nagaland", "Odisha", "Puducherry", "Punjab", "Rajasthan",
  "Sikkim", "Tamil Nadu", "Telangana", "Tripura", "Uttar Pradesh", "Uttarakhand", "West Bengal",
  "Andaman and Nicobar Islands", "Chandigarh", "Dadra and Nagar Haveli and Daman and Diu", "Lakshadweep",
];

// Checkout always pays online through Razorpay, where the customer picks
// UPI, card, net banking or wallet. The other ids are kept so orders that
// record the exact method (from the backend / Razorpay) still get a label.
export const PAYMENT_METHODS = [
  { id: "razorpay", label: "Online payment (Razorpay)", hint: "UPI, cards, net banking, wallets" },
  { id: "upi", label: "UPI", hint: "Google Pay, PhonePe, Paytm or any UPI app" },
  { id: "card", label: "Credit / Debit card", hint: "Visa, Mastercard, RuPay" },
  { id: "netbanking", label: "Net banking", hint: "All major Indian banks" },
  { id: "wallet", label: "Wallets", hint: "Paytm, Amazon Pay, Mobikwik" },
  { id: "cod", label: "Cash on delivery", hint: "Pay when the kit arrives" },
];

// Tracking steps shown to the member, in order.
export const ORDER_STEPS = [
  { id: "placed", label: "Order placed" },
  { id: "confirmed", label: "Order confirmed" },
  { id: "packed", label: "Packed" },
  { id: "shipped", label: "Shipped" },
  { id: "out_for_delivery", label: "Out for delivery" },
  { id: "delivered", label: "Delivered" },
];

const clean = (v, max) => String(v ?? "").trim().slice(0, max);

/** Returns an error message, or "" when the address is valid. */
export function validateAddress(a) {
  if (clean(a.fullName, 80).length < 2) return "Enter the receiver's full name.";
  if (!/^[6-9]\d{9}$/.test(String(a.phone).replace(/\D/g, "").slice(-10))) return "Enter a valid 10-digit mobile number.";
  if (clean(a.line1, 120).length < 3) return "Enter the house / flat number and building.";
  if (clean(a.line2, 120).length < 3) return "Enter the street, area or locality.";
  if (clean(a.city, 60).length < 2) return "Enter the city.";
  if (!INDIAN_STATES.includes(a.state)) return "Choose the state.";
  if (!/^[1-9]\d{5}$/.test(String(a.pincode))) return "Enter a valid 6-digit PIN code.";
  return "";
}

const cleanAddress = (a) => ({
  fullName: clean(a.fullName, 80),
  phone: String(a.phone).replace(/\D/g, "").slice(-10),
  line1: clean(a.line1, 120),
  line2: clean(a.line2, 120),
  landmark: clean(a.landmark, 80),
  city: clean(a.city, 60),
  state: a.state,
  pincode: String(a.pincode).trim(),
  type: a.type === "work" ? "work" : "home",
});

export async function fetchAddresses(uid) {
  await wait(120);
  return clone(readStore().addresses?.[uid] || []);
}

export async function saveAddress(uid, address) {
  const error = validateAddress(address);
  if (error) throw new Error(error);
  const record = { id: makeId("addr"), ...cleanAddress(address) };
  updateStore((s) => {
    s.addresses = s.addresses || {};
    s.addresses[uid] = [record, ...(s.addresses[uid] || [])].slice(0, 10);
  });
  await wait(120);
  return clone(record);
}

export async function deleteAddress(uid, addressId) {
  updateStore((s) => {
    s.addresses = s.addresses || {};
    s.addresses[uid] = (s.addresses[uid] || []).filter((a) => a.id !== addressId);
  });
  await wait(80);
}

export function priceKitOrder(offer, qty) {
  const quantity = Math.min(MAX_KIT_QTY, Math.max(1, Number(qty) || 1));
  const subtotal = offer.price * quantity;
  const mrpTotal = (offer.mrp || offer.price) * quantity;
  const delivery = offer.deliveryCharge || 0;
  return { quantity, subtotal, mrpTotal, discount: mrpTotal - subtotal, delivery, total: subtotal + delivery };
}

const orderNumber = () => `EP-${Math.floor(20000 + Math.random() * 79999)}`;

/**
 * KT2: creates the order as "payment pending". It becomes "confirmed" only
 * when Razorpay reports the payment (payKitOrder). If the member closes the
 * Razorpay window, the order stays pending and can be paid from its page.
 */
export async function createKitOrder({ user, offer, quantity, address, contact, paymentMethod = "razorpay", paid = false }) {
  if (!user) throw new Error("Please sign in to place your order.");
  const error = validateAddress(address);
  if (error) throw new Error(error);
  if (!PAYMENT_METHODS.some((m) => m.id === paymentMethod)) throw new Error("Unknown payment method.");

  const price = priceKitOrder(offer, quantity);
  const now = new Date().toISOString();
  const isCod = paymentMethod === "cod";
  const confirmed = isCod || paid;
  const order = {
    id: makeId("ord"),
    number: orderNumber(),
    uid: user.uid,
    item: { sku: "FAMILY-KIT", name: "EatProtein Family Health & Happiness Kit", unitPrice: offer.price, unitMrp: offer.mrp, quantity: price.quantity },
    pricing: price,
    currency: offer.currency,
    contact: { name: clean(contact.name, 80), email: clean(contact.email, 160), phone: String(contact.phone || "").replace(/\D/g, "").slice(-10) },
    address: cleanAddress(address),
    payment: {
      method: paymentMethod,
      status: isCod ? "cod" : paid ? "paid" : "pending",
      reference: paid ? `pay_demo_${Math.random().toString(36).slice(2, 12)}` : "",
    },
    status: confirmed ? "confirmed" : "payment_pending",
    history: [{ status: "placed", at: now }, ...(confirmed ? [{ status: "confirmed", at: now }] : [])],
    trackingNo: "",
    courier: "",
    estimatedDelivery: new Date(Date.now() + 5 * 864e5).toISOString(),
    createdAt: now,
  };
  updateStore((s) => {
    s.kitOrders = [order, ...(s.kitOrders || [])];
  });
  await wait(300);
  return clone(order);
}

/**
 * Marks a "payment pending" order paid after Razorpay's success callback.
 * With the backend, KT6 does this after checking razorpay_signature; the
 * website then only re-reads the order.
 */
export async function payKitOrder(orderId, uid, payment = {}) {
  let result = null;
  updateStore((s) => {
    const o = (s.kitOrders || []).find((x) => x.id === orderId && x.uid === uid);
    if (!o || o.status !== "payment_pending") return;
    o.payment = {
      ...o.payment,
      status: "paid",
      reference: payment.paymentId || `pay_demo_${Math.random().toString(36).slice(2, 12)}`,
      ...(payment.razorpayOrderId ? { gatewayOrderId: payment.razorpayOrderId } : {}),
    };
    o.status = "confirmed";
    o.history.push({ status: "confirmed", at: new Date().toISOString() });
    result = clone(o);
  });
  await wait(300);
  if (!result) throw new Error("This order cannot be paid now.");
  return result;
}

export async function cancelKitOrder(orderId, uid) {
  let result = null;
  updateStore((s) => {
    const o = (s.kitOrders || []).find((x) => x.id === orderId && x.uid === uid);
    if (!o || !["payment_pending", "confirmed"].includes(o.status)) return;
    o.status = "cancelled";
    o.history.push({ status: "cancelled", at: new Date().toISOString() });
    if (o.payment.status === "paid") o.payment.status = "refund_initiated";
    result = clone(o);
  });
  await wait(200);
  if (!result) throw new Error("This order can no longer be cancelled.");
  return result;
}

export async function fetchKitOrders(uid) {
  await wait(150);
  return clone((readStore().kitOrders || []).filter((o) => o.uid === uid));
}

export async function fetchKitOrder(orderId, uid) {
  await wait(120);
  return clone((readStore().kitOrders || []).find((o) => o.id === orderId && o.uid === uid) || null);
}

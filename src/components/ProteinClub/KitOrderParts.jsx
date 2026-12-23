import { useEffect, useState } from "react";
import { Banknote, Building2, CheckCircle2, CircleDot, CreditCard, Loader2, Lock, Smartphone, Wallet, X, XCircle } from "lucide-react";
import { ORDER_STEPS, PAYMENT_METHODS } from "../../services/kitOrderService";
import { openRazorpayCheckout } from "../../services/razorpay";

export const paymentIcon = { razorpay: CreditCard, upi: Smartphone, card: CreditCard, netbanking: Building2, wallet: Wallet, cod: Banknote };

export const money = (currency, n) => `${currency}${Number(n).toLocaleString("en-IN")}`;

export const formatDate = (iso, withTime = false) =>
  new Date(iso).toLocaleString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
    ...(withTime ? { hour: "numeric", minute: "2-digit" } : {}),
  });

export const STATUS_META = {
  payment_pending: { label: "Payment pending", tone: "bg-amber-50 text-amber-700 border-amber-200" },
  confirmed: { label: "Confirmed", tone: "bg-theme-surface-alt text-theme-primary border-theme-border-strong/40" },
  packed: { label: "Packed", tone: "bg-sky-50 text-sky-700 border-sky-200" },
  shipped: { label: "Shipped", tone: "bg-violet-50 text-violet-700 border-violet-200" },
  out_for_delivery: { label: "Out for delivery", tone: "bg-theme-accent-soft text-theme-accent border-theme-accent-border" },
  delivered: { label: "Delivered", tone: "bg-theme-sparkle-soft text-[#3f7d14] border-theme-sparkle-border" },
  cancelled: { label: "Cancelled", tone: "bg-red-50 text-red-600 border-red-200" },
};

export const paymentLabel = (order) => {
  const method = PAYMENT_METHODS.find((m) => m.id === order.payment.method)?.label || order.payment.method;
  const status = {
    paid: "Paid",
    pending: "Not paid yet",
    cod: "Pay on delivery",
    refund_initiated: "Refund started",
  }[order.payment.status];
  return `${method} · ${status}`;
};

export function OrderStatusBadge({ status }) {
  const meta = STATUS_META[status] || STATUS_META.confirmed;
  return (
    <span className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border px-2.5 py-0.5 text-xs font-bold ${meta.tone}`}>
      <span className="h-1.5 w-1.5 rounded-full bg-current" />
      {meta.label}
    </span>
  );
}

/** Vertical (or compact horizontal) tracking timeline. */
export function OrderTimeline({ order, compact = false }) {
  if (order.status === "cancelled") {
    return (
      <div className="flex items-center gap-2 rounded-xl bg-red-50 px-3 py-2 text-sm font-semibold text-red-600">
        <XCircle size={16} /> Order cancelled on {formatDate(order.history.at(-1).at, true)}
      </div>
    );
  }
  const reached = order.status === "payment_pending" ? 0 : ORDER_STEPS.findIndex((s) => s.id === order.status);
  const timeOf = (id) => order.history.find((h) => h.status === id)?.at;

  if (compact) {
    return (
      <div className="flex items-center gap-1" aria-label={`Progress: ${STATUS_META[order.status]?.label}`}>
        {ORDER_STEPS.map((s, i) => (
          <div key={s.id} className={`h-1.5 flex-1 rounded-full ${i <= reached ? "bg-theme-sparkle" : "bg-theme-surface-alt"}`} />
        ))}
      </div>
    );
  }

  return (
    <ol className="relative">
      {ORDER_STEPS.map((s, i) => {
        const done = i <= reached;
        const current = i === reached;
        const at = timeOf(s.id);
        return (
          <li key={s.id} className="relative flex gap-3 pb-5 last:pb-0">
            {i < ORDER_STEPS.length - 1 && (
              <span className={`absolute left-[11px] top-6 h-[calc(100%-18px)] w-0.5 ${i < reached ? "bg-theme-sparkle" : "bg-protein-border"}`} />
            )}
            <span className="relative z-10 mt-0.5">
              {done ? (
                <CheckCircle2 size={24} className="text-theme-sparkle" fill="rgb(241 249 232)" />
              ) : (
                <CircleDot size={24} className="text-protein-border" />
              )}
            </span>
            <div>
              <p className={`text-sm font-bold ${done ? "text-protein-dark" : "text-protein-muted"}`}>
                {s.label}
                {current && order.status !== "delivered" && (
                  <span className="ml-2 rounded-full bg-theme-accent-soft px-2 py-0.5 text-[11px] font-extrabold text-theme-accent">Now</span>
                )}
              </p>
              {at && <p className="text-xs text-protein-muted">{formatDate(at, true)}</p>}
              {s.id === "shipped" && order.trackingNo && (
                <p className="text-xs text-protein-muted">{order.courier || "Courier"} · {order.trackingNo}</p>
              )}
              {s.id === "confirmed" && order.status === "payment_pending" && (
                <p className="text-xs text-amber-700">Waiting for payment</p>
              )}
            </div>
          </li>
        );
      })}
    </ol>
  );
}

/**
 * Test stand-in for Razorpay Checkout, shown while no Razorpay key is set
 * (see services/razorpay.js). It looks like Razorpay's window: the customer
 * picks UPI, card, net banking or wallet here, not on the website.
 */
const DEMO_OPTIONS = [
  { id: "upi", label: "UPI", hint: "Google Pay, PhonePe, Paytm & more", icon: Smartphone },
  { id: "card", label: "Cards", hint: "Visa, Mastercard, RuPay", icon: CreditCard },
  { id: "netbanking", label: "Netbanking", hint: "All Indian banks", icon: Building2 },
  { id: "wallet", label: "Wallet", hint: "Amazon Pay, Mobikwik & more", icon: Wallet },
];

export function DemoPaymentModal({ open, order, onSuccess, onDismiss }) {
  const [busy, setBusy] = useState(false);
  const [option, setOption] = useState("upi");
  useEffect(() => {
    if (!open) {
      setBusy(false);
      setOption("upi");
    }
  }, [open]);
  if (!open || !order) return null;

  const amount = money(order.currency, order.pricing.total);
  const pay = () => {
    setBusy(true);
    window.setTimeout(() => onSuccess({ paymentId: `pay_demo_${Math.random().toString(36).slice(2, 12)}` }), 1400);
  };

  return (
    <div className="fixed inset-0 z-[100002] flex items-center justify-center bg-black/60 p-4" role="dialog" aria-modal="true" aria-label="Razorpay payment">
      <div className="flex w-full max-w-2xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl sm:flex-row">
        {/* Merchant + price panel, like Razorpay's left side */}
        <div className="flex flex-col justify-between bg-protein-dark p-5 text-white sm:w-[42%]">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-white text-lg font-extrabold text-protein-green">E</span>
              <span className="text-lg font-extrabold">EatProtein</span>
            </div>
            <div className="mt-5 rounded-xl bg-white/10 p-4">
              <p className="text-xs text-white/70">Price summary</p>
              <p className="mt-1 text-2xl font-extrabold">{amount}</p>
              <p className="mt-1 text-xs text-white/70">Order {order.number} · {order.pricing.quantity} family kit{order.pricing.quantity > 1 ? "s" : ""}</p>
            </div>
            {(order.contact.phone || order.contact.email) && (
              <div className="mt-3 rounded-xl bg-white/10 p-3 text-xs text-white/80">
                Using as <span className="block truncate font-semibold text-white">{order.contact.email || `+91 ${order.contact.phone}`}</span>
              </div>
            )}
          </div>
          <p className="mt-5 flex items-center gap-1.5 text-xs text-white/60"><Lock size={12} /> Secured by Razorpay</p>
        </div>

        {/* Payment options */}
        <div className="flex-1 p-5">
          <div className="mb-3 flex items-center justify-between">
            <p className="text-base font-extrabold text-protein-dark">Payment options</p>
            {!busy && (
              <button type="button" onClick={onDismiss} aria-label="Close payment" className="grid h-8 w-8 place-items-center rounded-full text-protein-muted hover:bg-protein-surface">
                <X size={18} />
              </button>
            )}
          </div>
          <div className="space-y-2">
            {DEMO_OPTIONS.map(({ id, label, hint, icon: Icon }) => (
              <label key={id} className={`flex cursor-pointer items-center gap-3 rounded-xl border p-3 transition ${option === id ? "border-protein-green bg-protein-soft/60" : "border-protein-border hover:border-protein-green/50"}`}>
                <input type="radio" name="demo-pay" className="h-4 w-4 accent-[#006B63]" checked={option === id} disabled={busy} onChange={() => setOption(id)} />
                <span className="grid h-9 w-9 place-items-center rounded-lg bg-protein-soft text-protein-green"><Icon size={18} /></span>
                <span><span className="block text-sm font-bold text-protein-dark">{label}</span><span className="block text-xs text-protein-muted">{hint}</span></span>
              </label>
            ))}
          </div>
          <p className="mt-3 rounded-xl bg-amber-50 p-2.5 text-xs leading-relaxed text-amber-800">
            Test mode: no money moves. Razorpay's real window opens here once the Razorpay key is added.
          </p>
          <button
            type="button"
            onClick={pay}
            disabled={busy}
            className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl bg-protein-dark py-3 text-base font-extrabold text-white transition hover:bg-protein-green disabled:opacity-70"
          >
            {busy ? <Loader2 size={18} className="animate-spin" /> : <Lock size={16} />}
            {busy ? "Processing payment…" : `Pay ${amount}`}
          </button>
        </div>
      </div>
    </div>
  );
}

/**
 * Opens Razorpay for an order (or the test window when no key is set).
 * Usage: const { pay, paymentModal } = useKitPayment({ onPaid, onDismiss });
 * call pay(order), and render {paymentModal}.
 * onPaid(order, { paymentId, razorpayOrderId, signature }); onDismiss(order).
 */
export function useKitPayment({ onPaid, onDismiss, onError }) {
  const [demoOrder, setDemoOrder] = useState(null);

  const pay = async (order) => {
    try {
      const mode = await openRazorpayCheckout({
        order,
        onSuccess: (payment) => onPaid(order, payment),
        onDismiss: () => onDismiss?.(order),
      });
      if (mode === "demo") setDemoOrder(order);
    } catch (err) {
      onError?.(err);
    }
  };

  const paymentModal = (
    <DemoPaymentModal
      open={Boolean(demoOrder)}
      order={demoOrder}
      onSuccess={(payment) => {
        const order = demoOrder;
        setDemoOrder(null);
        onPaid(order, payment);
      }}
      onDismiss={() => {
        const order = demoOrder;
        setDemoOrder(null);
        onDismiss?.(order);
      }}
    />
  );

  return { pay, paymentModal };
}

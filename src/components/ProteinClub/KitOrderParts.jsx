import { useEffect, useState } from "react";
import { Banknote, Building2, CheckCircle2, CircleDot, CreditCard, Loader2, Lock, Smartphone, Wallet, X, XCircle } from "lucide-react";
import { ORDER_STEPS, PAYMENT_METHODS } from "../../services/kitOrderService";

export const paymentIcon = { upi: Smartphone, card: CreditCard, netbanking: Building2, wallet: Wallet, cod: Banknote };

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
 * Stand-in for the payment gateway's checkout window (for example Razorpay
 * Checkout). The real gateway collects card / UPI / bank details on its own
 * page; this website never sees them. Replace with the gateway SDK call.
 */
export function DemoPaymentModal({ open, amount, currency, method, orderNumber, onSuccess, onDismiss }) {
  const [busy, setBusy] = useState(false);
  useEffect(() => {
    if (!open) setBusy(false);
  }, [open]);
  if (!open) return null;
  const Icon = paymentIcon[method] || CreditCard;
  const label = PAYMENT_METHODS.find((m) => m.id === method)?.label;

  const pay = () => {
    setBusy(true);
    window.setTimeout(() => onSuccess(), 1400);
  };

  return (
    <div className="fixed inset-0 z-[100002] flex items-center justify-center bg-black/60 p-4" role="dialog" aria-modal="true" aria-label="Payment">
      <div className="w-full max-w-sm overflow-hidden rounded-2xl bg-white shadow-2xl">
        <div className="flex items-center justify-between bg-protein-dark px-5 py-4 text-white">
          <div>
            <p className="text-xs text-white/70">Paying EatProtein</p>
            <p className="text-2xl font-extrabold">{money(currency, amount)}</p>
            <p className="text-xs text-white/70">Order {orderNumber}</p>
          </div>
          {!busy && (
            <button type="button" onClick={onDismiss} aria-label="Close payment" className="grid h-8 w-8 place-items-center rounded-full bg-white/15 hover:bg-white/25">
              <X size={16} />
            </button>
          )}
        </div>
        <div className="p-5">
          <div className="flex items-center gap-3 rounded-xl border border-protein-border p-3">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-protein-soft text-protein-green"><Icon size={20} /></span>
            <div>
              <p className="text-sm font-bold text-protein-dark">{label}</p>
              <p className="text-xs text-protein-muted">You would finish this step in your {method === "upi" ? "UPI app" : method === "netbanking" ? "bank's page" : "gateway window"}.</p>
            </div>
          </div>
          <p className="mt-3 rounded-xl bg-amber-50 p-3 text-xs leading-relaxed text-amber-800">
            Demo payment: no money moves. The live site opens the payment gateway here.
          </p>
          <button
            type="button"
            onClick={pay}
            disabled={busy}
            className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-theme-accent py-3 text-base font-extrabold text-white transition hover:bg-theme-accent-hover disabled:opacity-70"
          >
            {busy ? <Loader2 size={18} className="animate-spin" /> : <Lock size={16} />}
            {busy ? "Processing payment…" : `Pay ${money(currency, amount)}`}
          </button>
          {!busy && (
            <button type="button" onClick={onDismiss} className="mt-2 w-full py-2 text-sm font-semibold text-protein-muted hover:text-protein-dark">
              Cancel payment
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

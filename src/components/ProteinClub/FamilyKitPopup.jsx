import { useEffect } from "react";
import { ArrowRight, CheckCircle2, CreditCard, ShieldCheck, ShoppingBag, Truck, X } from "lucide-react";

/**
 * "Get Your Family Kit" popup: the kit price, what's inside and a Buy button
 * that opens the website checkout. Closes on X, a click outside or Esc.
 */
export default function FamilyKitPopup({
  open,
  onClose,
  backgroundImage,
  offer,
  includes = [],
  onBuy,
}) {
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  const format = (amount) => `${offer.currency}${amount.toLocaleString("en-IN")}`;
  const savePercent = offer.mrp > offer.price ? Math.round((1 - offer.price / offer.mrp) * 100) : 0;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="family-kit-title"
      onClick={onClose}
      className="fixed inset-0 z-[100001] flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-3xl bg-protein-dark text-white shadow-2xl"
      >
        {/* Background: the page's hero image under a dark theme gradient */}
        <img
          src={backgroundImage}
          alt=""
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-protein-dark/60 via-protein-dark/85 to-protein-dark" />

        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute right-3 top-3 z-10 grid h-9 w-9 place-items-center rounded-full bg-white/15 text-white backdrop-blur transition hover:bg-white/25"
        >
          <X size={18} />
        </button>

        <div className="relative px-5 pb-6 pt-24 sm:px-7 sm:pt-32">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-theme-accent px-3 py-1 text-xs font-extrabold uppercase tracking-wide text-white">
            <ShoppingBag size={14} /> Family Kit
          </span>
          <h2 id="family-kit-title" className="mt-3 text-2xl font-extrabold leading-tight sm:text-3xl">
            EatProtein Family Health &amp; Happiness Kit
          </h2>

          <div className="mt-4 flex flex-wrap items-end gap-x-3 gap-y-1">
            <span className="text-4xl font-black tabular-nums text-theme-accent-gold sm:text-5xl">
              {format(offer.price)}
            </span>
            {offer.mrp > offer.price && (
              <>
                <span className="pb-1.5 text-lg font-semibold text-white/60 line-through tabular-nums">
                  {format(offer.mrp)}
                </span>
                <span className="mb-2 rounded-full bg-theme-sparkle px-2.5 py-0.5 text-xs font-extrabold text-protein-dark">
                  Save {savePercent}%
                </span>
              </>
            )}
          </div>
          <p className="mt-1 text-xs text-white/70">{offer.note}</p>

          {includes.length > 0 && (
            <ul className="mt-4 grid grid-cols-1 gap-1.5 sm:grid-cols-2">
              {includes.map((item) => (
                <li key={item} className="flex items-start gap-2 text-sm text-white/90">
                  <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-theme-sparkle" />
                  {item}
                </li>
              ))}
            </ul>
          )}

          <button
            type="button"
            onClick={onBuy}
            className="mt-6 flex w-full items-center justify-center gap-2 rounded-2xl bg-theme-accent px-5 py-4 text-lg font-extrabold text-white shadow-lg transition hover:-translate-y-0.5 hover:bg-theme-accent-hover focus:outline-none focus-visible:ring-4 focus-visible:ring-theme-accent/40"
          >
            <ShoppingBag size={20} />
            Buy Now · {format(offer.price)}
            <ArrowRight size={20} />
          </button>
          <div className="mt-3 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-xs font-semibold text-white/75">
            <span className="inline-flex items-center gap-1"><ShieldCheck size={14} className="text-theme-sparkle" />Secure checkout</span>
            <span className="inline-flex items-center gap-1"><CreditCard size={14} className="text-theme-sparkle" />UPI, cards, net banking · Razorpay</span>
            <span className="inline-flex items-center gap-1"><Truck size={14} className="text-theme-sparkle" />Delivered in 3–5 days</span>
          </div>
        </div>
      </div>
    </div>
  );
}

import { useEffect, useMemo, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  ArrowLeft, CheckCircle2, ChevronRight, Home, Loader2, LogIn, MapPin, Minus, Plus, ShieldCheck, ShoppingBag, Trash2, Truck, User,
  Briefcase,
} from "lucide-react";
import { useProteinClubAuth } from "../../context/ProteinClubAuthContext";
import {
  INDIAN_STATES, MAX_KIT_QTY, PAYMENT_METHODS, createKitOrder, deleteAddress, fetchAddresses, payKitOrder, priceKitOrder, saveAddress,
  validateAddress,
} from "../../services/kitOrderService";
import { DemoPaymentModal, money, paymentIcon } from "../../components/ProteinClub/KitOrderParts";
import { FAMILY_GAME_PATH, KIT_CHECKOUT_PATH, ORDERS_PATH, familyGameImages, familyKitOffer, kitItems } from "./data/familyGame";

const emptyAddress = { fullName: "", phone: "", line1: "", line2: "", landmark: "", city: "", state: "", pincode: "", type: "home" };

const inputCls =
  "w-full rounded-xl border border-protein-border bg-white px-3.5 py-2.5 text-sm text-protein-dark outline-none transition placeholder:text-protein-muted/60 focus:border-protein-green focus:ring-2 focus:ring-protein-green/15";

function Section({ step, title, icon: Icon, children, done }) {
  return (
    <section className="rounded-3xl border border-protein-border bg-white p-5 shadow-sm sm:p-6">
      <div className="mb-4 flex items-center gap-3">
        <span className={`grid h-8 w-8 place-items-center rounded-full text-sm font-extrabold ${done ? "bg-theme-sparkle text-white" : "bg-protein-soft text-protein-green"}`}>
          {done ? <CheckCircle2 size={18} /> : step}
        </span>
        <h2 className="flex items-center gap-2 text-lg font-extrabold text-protein-dark">
          <Icon size={19} className="text-protein-green" />
          {title}
        </h2>
      </div>
      {children}
    </section>
  );
}

const Label = ({ children, htmlFor }) => (
  <label htmlFor={htmlFor} className="mb-1 block text-xs font-semibold text-protein-muted">
    {children}
  </label>
);

export default function KitCheckout() {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, profile, privateInfo, showToast } = useProteinClubAuth();
  const offer = familyKitOffer;

  const [qty, setQty] = useState(1);
  const [contact, setContact] = useState({ name: "", phone: "", email: "" });
  const [addresses, setAddresses] = useState([]);
  const [selectedId, setSelectedId] = useState("");
  const [adding, setAdding] = useState(false);
  const [draft, setDraft] = useState(emptyAddress);
  const [saveForLater, setSaveForLater] = useState(true);
  const [method, setMethod] = useState("upi");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [pendingOrder, setPendingOrder] = useState(null);

  const price = useMemo(() => priceKitOrder(offer, qty), [offer, qty]);

  // Prefill contact details from the signed-in member.
  useEffect(() => {
    if (!user) return;
    const phone = (privateInfo?.mobile || user.phoneNumber || "").replace(/\D/g, "").slice(-10);
    setContact({
      name: privateInfo?.fullName || profile?.displayName || user.displayName || "",
      phone,
      email: privateInfo?.email || user.email || "",
    });
    fetchAddresses(user.uid).then((list) => {
      setAddresses(list);
      if (list.length) setSelectedId(list[0].id);
      else setAdding(true);
    });
  }, [user, profile, privateInfo]);

  const useMyDetails = () => setDraft((d) => ({ ...d, fullName: contact.name, phone: contact.phone }));
  const setField = (key) => (e) => setDraft((d) => ({ ...d, [key]: e.target.value }));

  const removeAddress = async (id) => {
    await deleteAddress(user.uid, id);
    const next = addresses.filter((a) => a.id !== id);
    setAddresses(next);
    if (selectedId === id) setSelectedId(next[0]?.id || "");
    if (!next.length) setAdding(true);
  };

  const chosenAddress = adding ? draft : addresses.find((a) => a.id === selectedId);

  const placeOrder = async () => {
    setError("");
    if (!user) return;
    if (contact.name.trim().length < 2) return setError("Enter your name under Your details.");
    if (!/^[6-9]\d{9}$/.test(contact.phone)) return setError("Enter a valid 10-digit mobile number under Your details.");
    if (contact.email && !/^\S+@\S+\.\S+$/.test(contact.email)) return setError("Enter a valid email, or leave it empty.");
    if (!chosenAddress) return setError("Add a delivery address.");
    const addrError = validateAddress(chosenAddress);
    if (addrError) return setError(addrError);

    setBusy(true);
    try {
      if (adding && saveForLater) {
        const saved = await saveAddress(user.uid, chosenAddress);
        setAddresses((list) => [saved, ...list]);
        setSelectedId(saved.id);
        setAdding(false);
      }
      const order = await createKitOrder({ user, offer, quantity: qty, address: chosenAddress, contact, paymentMethod: method, paid: false });
      if (method === "cod") {
        navigate(`${ORDERS_PATH}/${order.id}`, { state: { placed: true } });
      } else {
        setPendingOrder(order);
      }
    } catch (err) {
      setError(err.message || "Could not place the order. Please try again.");
    } finally {
      setBusy(false);
    }
  };

  const onPaid = async () => {
    const order = await payKitOrder(pendingOrder.id, user.uid);
    setPendingOrder(null);
    navigate(`${ORDERS_PATH}/${order.id}`, { state: { placed: true } });
  };

  const onPaymentDismissed = () => {
    const id = pendingOrder.id;
    setPendingOrder(null);
    showToast("Payment not completed. You can pay from your order page.", "info");
    navigate(`${ORDERS_PATH}/${id}`);
  };

  return (
    <div className="min-h-screen bg-protein-surface">
      <div className="mx-auto w-full max-w-6xl px-4 py-6 sm:px-6 lg:py-8">
        <nav aria-label="Breadcrumb" className="mb-4 flex flex-wrap items-center gap-1.5 text-xs font-medium text-protein-muted sm:text-sm">
          <Link to="/protein-club" className="text-protein-green hover:underline">Protein Club</Link>
          <ChevronRight size={14} />
          <Link to={FAMILY_GAME_PATH} className="text-protein-green hover:underline">Family Game</Link>
          <ChevronRight size={14} />
          <span className="font-semibold text-protein-dark">Checkout</span>
        </nav>

        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-2xl font-extrabold text-protein-dark sm:text-3xl">Checkout</h1>
            <p className="text-sm text-protein-muted">Family Health &amp; Happiness Kit, delivered to your door.</p>
          </div>
          <Link to={FAMILY_GAME_PATH} className="inline-flex items-center gap-1.5 text-sm font-bold text-protein-green hover:underline">
            <ArrowLeft size={16} /> Back to Family Game
          </Link>
        </div>

        <div className="grid gap-6 lg:grid-cols-[1fr_380px]">
          <div className="space-y-5">
            {!user ? (
              <section className="rounded-3xl border border-protein-border bg-white p-6 text-center shadow-sm">
                <span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-protein-soft text-protein-green"><LogIn size={26} /></span>
                <h2 className="mt-3 text-xl font-extrabold text-protein-dark">Sign in to place your order</h2>
                <p className="mx-auto mt-1 max-w-md text-sm text-protein-muted">
                  We use your Protein Club account for order updates, tracking and to link the kit to your family game.
                </p>
                <Link
                  to="/protein-club/login"
                  state={{ from: { pathname: KIT_CHECKOUT_PATH } }}
                  className="mt-4 inline-flex items-center gap-2 rounded-xl bg-theme-accent px-6 py-3 text-sm font-extrabold text-white hover:bg-theme-accent-hover"
                >
                  <LogIn size={17} /> Sign in / Join free
                </Link>
                <p className="mt-2 text-xs text-protein-muted">You'll come back to this page after signing in.</p>
              </section>
            ) : (
              <>
                <Section step={1} title="Your details" icon={User} done={contact.name && /^[6-9]\d{9}$/.test(contact.phone)}>
                  <p className="-mt-2 mb-4 text-xs text-protein-muted">From your Protein Club profile. Order updates go to this number{contact.email ? " and email" : ""}.</p>
                  <div className="grid gap-4 sm:grid-cols-3">
                    <div>
                      <Label htmlFor="c-name">Full name</Label>
                      <input id="c-name" className={inputCls} value={contact.name} maxLength={80} onChange={(e) => setContact((c) => ({ ...c, name: e.target.value }))} />
                    </div>
                    <div>
                      <Label htmlFor="c-phone">Mobile number</Label>
                      <div className="flex">
                        <span className="rounded-l-xl border border-r-0 border-protein-border bg-protein-soft px-3 py-2.5 text-sm font-bold text-protein-dark">+91</span>
                        <input id="c-phone" inputMode="numeric" className={`${inputCls} rounded-l-none`} value={contact.phone} maxLength={10} onChange={(e) => setContact((c) => ({ ...c, phone: e.target.value.replace(/\D/g, "") }))} />
                      </div>
                    </div>
                    <div>
                      <Label htmlFor="c-email">Email (optional)</Label>
                      <input id="c-email" type="email" className={inputCls} value={contact.email} maxLength={160} onChange={(e) => setContact((c) => ({ ...c, email: e.target.value }))} />
                    </div>
                  </div>
                </Section>

                <Section step={2} title="Delivery address" icon={MapPin} done={!adding && Boolean(selectedId)}>
                  {addresses.length > 0 && (
                    <div className="space-y-2.5">
                      {addresses.map((a) => {
                        const active = !adding && selectedId === a.id;
                        const TypeIcon = a.type === "work" ? Briefcase : Home;
                        return (
                          <label key={a.id} className={`flex cursor-pointer gap-3 rounded-2xl border p-4 transition ${active ? "border-protein-green bg-protein-soft/60 ring-1 ring-protein-green" : "border-protein-border hover:border-protein-green/50"}`}>
                            <input type="radio" name="address" className="mt-1 h-4 w-4 accent-[#006B63]" checked={active} onChange={() => { setSelectedId(a.id); setAdding(false); }} />
                            <span className="min-w-0 flex-1 text-sm">
                              <span className="flex items-center gap-2 font-bold text-protein-dark">
                                {a.fullName}
                                <span className="inline-flex items-center gap-1 rounded-full bg-white px-2 py-0.5 text-[11px] font-bold uppercase text-protein-muted ring-1 ring-protein-border"><TypeIcon size={11} />{a.type}</span>
                              </span>
                              <span className="mt-0.5 block text-protein-muted">
                                {a.line1}, {a.line2}{a.landmark ? `, near ${a.landmark}` : ""}, {a.city}, {a.state} {a.pincode}
                              </span>
                              <span className="block text-protein-muted">+91 {a.phone}</span>
                            </span>
                            <button type="button" aria-label="Delete address" onClick={(e) => { e.preventDefault(); removeAddress(a.id); }} className="h-8 w-8 shrink-0 rounded-lg text-protein-muted hover:bg-red-50 hover:text-red-600">
                              <Trash2 size={16} className="mx-auto" />
                            </button>
                          </label>
                        );
                      })}
                      {!adding && (
                        <button type="button" onClick={() => { setAdding(true); setDraft(emptyAddress); }} className="flex w-full items-center justify-center gap-2 rounded-2xl border border-dashed border-protein-green/50 py-3 text-sm font-bold text-protein-green hover:bg-protein-soft">
                          <Plus size={16} /> Add a new address
                        </button>
                      )}
                    </div>
                  )}

                  {adding && (
                    <div className={addresses.length ? "mt-4 rounded-2xl border border-protein-border p-4" : ""}>
                      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                        <p className="text-sm font-bold text-protein-dark">New address</p>
                        <div className="flex gap-3">
                          <button type="button" onClick={useMyDetails} className="text-xs font-bold text-protein-green hover:underline">Use my name &amp; number</button>
                          {addresses.length > 0 && <button type="button" onClick={() => setAdding(false)} className="text-xs font-bold text-protein-muted hover:underline">Cancel</button>}
                        </div>
                      </div>
                      <div className="grid gap-4 sm:grid-cols-2">
                        <div><Label htmlFor="a-name">Receiver's full name</Label><input id="a-name" className={inputCls} value={draft.fullName} maxLength={80} onChange={setField("fullName")} /></div>
                        <div><Label htmlFor="a-phone">Mobile number</Label><input id="a-phone" inputMode="numeric" className={inputCls} value={draft.phone} maxLength={10} onChange={(e) => setDraft((d) => ({ ...d, phone: e.target.value.replace(/\D/g, "") }))} placeholder="10-digit number" /></div>
                        <div className="sm:col-span-2"><Label htmlFor="a-l1">Flat / house no., building</Label><input id="a-l1" className={inputCls} value={draft.line1} maxLength={120} onChange={setField("line1")} placeholder="Flat 302, Sai Residency" /></div>
                        <div className="sm:col-span-2"><Label htmlFor="a-l2">Street, area, locality</Label><input id="a-l2" className={inputCls} value={draft.line2} maxLength={120} onChange={setField("line2")} placeholder="MVP Colony, Sector 4" /></div>
                        <div><Label htmlFor="a-lm">Landmark (optional)</Label><input id="a-lm" className={inputCls} value={draft.landmark} maxLength={80} onChange={setField("landmark")} /></div>
                        <div><Label htmlFor="a-pin">PIN code</Label><input id="a-pin" inputMode="numeric" className={inputCls} value={draft.pincode} maxLength={6} onChange={(e) => setDraft((d) => ({ ...d, pincode: e.target.value.replace(/\D/g, "") }))} /></div>
                        <div><Label htmlFor="a-city">City</Label><input id="a-city" className={inputCls} value={draft.city} maxLength={60} onChange={setField("city")} /></div>
                        <div>
                          <Label htmlFor="a-state">State</Label>
                          <select id="a-state" className={inputCls} value={draft.state} onChange={setField("state")}>
                            <option value="">Choose state</option>
                            {INDIAN_STATES.map((s) => <option key={s}>{s}</option>)}
                          </select>
                        </div>
                      </div>
                      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                        <div className="flex gap-2">
                          {[["home", "Home", Home], ["work", "Work", Briefcase]].map(([v, l, I]) => (
                            <button key={v} type="button" onClick={() => setDraft((d) => ({ ...d, type: v }))} className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-bold ${draft.type === v ? "border-protein-green bg-protein-green text-white" : "border-protein-border text-protein-muted"}`}>
                              <I size={13} />{l}
                            </button>
                          ))}
                        </div>
                        <label className="flex items-center gap-2 text-sm text-protein-dark">
                          <input type="checkbox" className="h-4 w-4 accent-[#006B63]" checked={saveForLater} onChange={(e) => setSaveForLater(e.target.checked)} />
                          Save this address for next time
                        </label>
                      </div>
                    </div>
                  )}
                </Section>

                <Section step={3} title="Payment method" icon={ShieldCheck}>
                  <div className="grid gap-2.5 sm:grid-cols-2">
                    {PAYMENT_METHODS.map((m) => {
                      const Icon = paymentIcon[m.id];
                      const active = method === m.id;
                      return (
                        <label key={m.id} className={`flex cursor-pointer items-center gap-3 rounded-2xl border p-3.5 transition ${active ? "border-protein-green bg-protein-soft/60 ring-1 ring-protein-green" : "border-protein-border hover:border-protein-green/50"}`}>
                          <input type="radio" name="payment" className="h-4 w-4 accent-[#006B63]" checked={active} onChange={() => setMethod(m.id)} />
                          <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl ${active ? "bg-protein-green text-white" : "bg-protein-soft text-protein-green"}`}><Icon size={19} /></span>
                          <span><span className="block text-sm font-bold text-protein-dark">{m.label}</span><span className="block text-xs text-protein-muted">{m.hint}</span></span>
                        </label>
                      );
                    })}
                  </div>
                  <p className="mt-3 flex items-start gap-2 text-xs text-protein-muted">
                    <ShieldCheck size={14} className="mt-0.5 shrink-0 text-protein-green" />
                    {method === "cod"
                      ? "Pay in cash or UPI to the delivery partner when the kit arrives."
                      : "You'll enter your payment details on the payment gateway's secure page. EatProtein never sees or stores your card or bank details."}
                  </p>
                </Section>
              </>
            )}
          </div>

          {/* Order summary */}
          <aside className="h-fit space-y-4 lg:sticky lg:top-24">
            <div className="overflow-hidden rounded-3xl border border-protein-border bg-white shadow-sm">
              <div className="flex gap-3 border-b border-protein-border p-4">
                <img src={familyGameImages.familyKitPreview} alt="" className="h-20 w-24 shrink-0 rounded-xl object-cover" />
                <div className="min-w-0">
                  <p className="text-sm font-extrabold leading-snug text-protein-dark">EatProtein Family Health &amp; Happiness Kit</p>
                  <p className="mt-0.5 text-xs text-protein-muted">{money(offer.currency, offer.price)} each</p>
                  <div className="mt-2 inline-flex items-center rounded-xl border border-protein-border">
                    <button type="button" aria-label="Fewer kits" disabled={qty <= 1} onClick={() => setQty((q) => q - 1)} className="grid h-8 w-8 place-items-center text-protein-dark disabled:opacity-40"><Minus size={14} /></button>
                    <span className="w-8 text-center text-sm font-extrabold" aria-live="polite">{qty}</span>
                    <button type="button" aria-label="More kits" disabled={qty >= MAX_KIT_QTY} onClick={() => setQty((q) => q + 1)} className="grid h-8 w-8 place-items-center text-protein-dark disabled:opacity-40"><Plus size={14} /></button>
                  </div>
                </div>
              </div>
              <ul className="space-y-1 border-b border-protein-border p-4">
                {kitItems.map((k) => (
                  <li key={k.title} className="flex items-start gap-2 text-xs text-protein-muted"><CheckCircle2 size={14} className="mt-px shrink-0 text-theme-sparkle" />{k.title}</li>
                ))}
              </ul>
              <dl className="space-y-2 p-4 text-sm">
                <div className="flex justify-between"><dt className="text-protein-muted">MRP ({price.quantity} kit{price.quantity > 1 ? "s" : ""})</dt><dd className="text-protein-muted line-through">{money(offer.currency, price.mrpTotal)}</dd></div>
                {price.discount > 0 && <div className="flex justify-between"><dt className="text-protein-muted">Discount</dt><dd className="font-bold text-[#3f9a17]">−{money(offer.currency, price.discount)}</dd></div>}
                <div className="flex justify-between"><dt className="text-protein-muted">Delivery</dt><dd className="font-bold text-[#3f9a17]">{price.delivery ? money(offer.currency, price.delivery) : "Free"}</dd></div>
                <div className="flex justify-between border-t border-dashed border-protein-border pt-3 text-base"><dt className="font-extrabold text-protein-dark">Total</dt><dd className="font-extrabold text-protein-dark">{money(offer.currency, price.total)}</dd></div>
                <p className="text-[11px] text-protein-muted">Inclusive of all taxes</p>
              </dl>
              <div className="px-4 pb-4">
                {error && <p role="alert" className="mb-3 rounded-xl bg-red-50 px-3 py-2 text-sm font-semibold text-red-600">{error}</p>}
                {user ? (
                  <button type="button" onClick={placeOrder} disabled={busy} className="flex w-full items-center justify-center gap-2 rounded-2xl bg-theme-accent py-3.5 text-base font-extrabold text-white shadow-md transition hover:bg-theme-accent-hover disabled:opacity-70">
                    {busy ? <Loader2 size={18} className="animate-spin" /> : <ShoppingBag size={18} />}
                    {method === "cod" ? "Place order (Cash on delivery)" : `Place order & pay ${money(offer.currency, price.total)}`}
                  </button>
                ) : (
                  <Link to="/protein-club/login" state={{ from: { pathname: location.pathname } }} className="flex w-full items-center justify-center gap-2 rounded-2xl bg-theme-accent py-3.5 text-base font-extrabold text-white hover:bg-theme-accent-hover">
                    <LogIn size={18} /> Sign in to continue
                  </Link>
                )}
              </div>
            </div>
            <div className="flex items-start gap-3 rounded-2xl bg-white p-4 text-xs text-protein-muted ring-1 ring-protein-border">
              <Truck size={18} className="shrink-0 text-protein-green" />
              <span>Delivered in 3–5 working days. Track it any time under <b className="text-protein-dark">Order History</b> in your Protein Club. Scan the QR code inside the box to start the family game.</span>
            </div>
          </aside>
        </div>
      </div>

      <DemoPaymentModal
        open={Boolean(pendingOrder)}
        amount={pendingOrder?.pricing.total}
        currency={offer.currency}
        method={method}
        orderNumber={pendingOrder?.number}
        onSuccess={onPaid}
        onDismiss={onPaymentDismissed}
      />
    </div>
  );
}

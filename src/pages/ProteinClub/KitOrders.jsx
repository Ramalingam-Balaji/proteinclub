import { useCallback, useEffect, useState } from "react";
import { Link, useLocation, useParams } from "react-router-dom";
import {
  CalendarClock, CheckCircle2, ChevronRight, CreditCard, Loader2, LogIn, MapPin, Package, PartyPopper, QrCode, ShoppingBag, Truck, XCircle,
} from "lucide-react";
import ProteinClubLayout from "../../components/ProteinClub/ProteinClubLayout";
import { useProteinClubAuth } from "../../context/ProteinClubAuthContext";
import { cancelKitOrder, fetchKitOrder, fetchKitOrders, payKitOrder } from "../../services/kitOrderService";
import { DemoPaymentModal, OrderStatusBadge, OrderTimeline, formatDate, money, paymentLabel } from "../../components/ProteinClub/KitOrderParts";
import { FAMILY_GAME_PATH, ORDERS_PATH, familyGameImages } from "./data/familyGame";

function SignInPrompt({ from }) {
  return (
    <div className="rounded-3xl border border-protein-border bg-white p-8 text-center shadow-sm">
      <span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-protein-soft text-protein-green"><LogIn size={26} /></span>
      <h2 className="mt-3 text-xl font-extrabold text-protein-dark">Sign in to see your orders</h2>
      <Link to="/protein-club/login" state={{ from: { pathname: from } }} className="mt-4 inline-flex items-center gap-2 rounded-xl bg-theme-accent px-6 py-3 text-sm font-extrabold text-white hover:bg-theme-accent-hover">
        <LogIn size={17} /> Sign in
      </Link>
    </div>
  );
}

/** Order History: every family kit order of the signed-in member. */
export function KitOrderList() {
  const { user } = useProteinClubAuth();
  const [orders, setOrders] = useState(null);

  useEffect(() => {
    if (!user) return;
    fetchKitOrders(user.uid).then(setOrders);
  }, [user]);

  return (
    <ProteinClubLayout breadcrumbs={[{ label: "Order History" }]}>
      <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold text-protein-dark sm:text-3xl">Order History</h1>
          <p className="text-sm text-protein-muted">Track your family kit orders.</p>
        </div>
        <Link to={FAMILY_GAME_PATH} className="inline-flex items-center gap-2 rounded-xl bg-theme-accent px-4 py-2.5 text-sm font-extrabold text-white hover:bg-theme-accent-hover">
          <ShoppingBag size={16} /> Order a family kit
        </Link>
      </div>

      {!user ? (
        <SignInPrompt from={ORDERS_PATH} />
      ) : orders === null ? (
        <div className="flex justify-center py-16 text-protein-muted"><Loader2 className="animate-spin" /></div>
      ) : orders.length === 0 ? (
        <div className="rounded-3xl border border-protein-border bg-white p-10 text-center shadow-sm">
          <Package size={40} className="mx-auto text-protein-border" />
          <h2 className="mt-3 text-lg font-extrabold text-protein-dark">No orders yet</h2>
          <p className="mt-1 text-sm text-protein-muted">Your Family Health &amp; Happiness Kit orders will show up here.</p>
          <Link to={FAMILY_GAME_PATH} className="mt-4 inline-flex items-center gap-1 text-sm font-bold text-protein-green hover:underline">Explore the family game <ChevronRight size={15} /></Link>
        </div>
      ) : (
        <div className="space-y-4">
          {orders.map((o) => (
            <Link key={o.id} to={`${ORDERS_PATH}/${o.id}`} className="block rounded-3xl border border-protein-border bg-white p-4 shadow-sm transition hover:border-protein-green/50 hover:shadow-md sm:p-5">
              <div className="flex flex-wrap items-start gap-4">
                <img src={familyGameImages.familyKitPreview} alt="" className="h-16 w-20 shrink-0 rounded-xl object-cover" />
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-base font-extrabold text-protein-dark">Order {o.number}</span>
                    <OrderStatusBadge status={o.status} />
                  </div>
                  <p className="mt-0.5 text-sm text-protein-muted">
                    {o.item.quantity} × Family kit · {money(o.currency, o.pricing.total)} · placed {formatDate(o.createdAt)}
                  </p>
                  {o.status !== "cancelled" && o.status !== "delivered" && (
                    <p className="mt-0.5 text-xs text-protein-muted">Expected by {formatDate(o.estimatedDelivery)}</p>
                  )}
                </div>
                <span className="inline-flex items-center gap-1 self-center text-sm font-bold text-protein-green">
                  {o.status === "payment_pending" ? "Pay now" : "Track order"} <ChevronRight size={16} />
                </span>
              </div>
              <div className="mt-4"><OrderTimeline order={o} compact /></div>
            </Link>
          ))}
        </div>
      )}
    </ProteinClubLayout>
  );
}

/** One order: tracking timeline, items, address, payment, actions. */
export function KitOrderDetail() {
  const { orderId } = useParams();
  const { user, showToast } = useProteinClubAuth();
  const location = useLocation();
  const [order, setOrder] = useState(undefined);
  const [paying, setPaying] = useState(false);
  const [confirmCancel, setConfirmCancel] = useState(false);
  const justPlaced = Boolean(location.state?.placed);

  const load = useCallback(() => {
    if (user) fetchKitOrder(orderId, user.uid).then(setOrder);
  }, [orderId, user]);
  useEffect(load, [load]);

  const doCancel = async () => {
    try {
      const next = await cancelKitOrder(order.id, user.uid);
      setOrder(next);
      showToast(next.payment.status === "refund_initiated" ? "Order cancelled. Your refund has started." : "Order cancelled.", "info");
    } catch (err) {
      showToast(err.message, "error");
    }
    setConfirmCancel(false);
  };

  const onPaid = async () => {
    const next = await payKitOrder(order.id, user.uid);
    setPaying(false);
    setOrder(next);
    showToast("Payment received. Your order is confirmed!");
  };

  const Box = ({ icon: Icon, title, children }) => (
    <div className="rounded-3xl border border-protein-border bg-white p-5 shadow-sm">
      <h2 className="mb-3 flex items-center gap-2 text-base font-extrabold text-protein-dark"><Icon size={18} className="text-protein-green" />{title}</h2>
      {children}
    </div>
  );

  return (
    <ProteinClubLayout breadcrumbs={[{ label: "Order History", to: ORDERS_PATH }, { label: order?.number || "Order" }]}>
      {!user ? (
        <SignInPrompt from={location.pathname} />
      ) : order === undefined ? (
        <div className="flex justify-center py-16 text-protein-muted"><Loader2 className="animate-spin" /></div>
      ) : order === null ? (
        <div className="rounded-3xl border border-protein-border bg-white p-10 text-center">
          <p className="font-bold text-protein-dark">Order not found.</p>
          <Link to={ORDERS_PATH} className="mt-2 inline-block text-sm font-bold text-protein-green hover:underline">Back to Order History</Link>
        </div>
      ) : (
        <>
          {justPlaced && order.status !== "payment_pending" && (
            <div className="mb-5 flex items-start gap-3 rounded-3xl bg-gradient-to-r from-protein-green to-protein-dark p-5 text-white shadow-md">
              <PartyPopper size={28} className="shrink-0 text-theme-accent-gold" />
              <div>
                <p className="text-lg font-extrabold">Thank you! Your order is placed.</p>
                <p className="text-sm text-white/85">Order {order.number} is confirmed. We'll send updates to +91 {order.contact.phone}.</p>
              </div>
            </div>
          )}
          {order.status === "payment_pending" && (
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3 rounded-3xl border border-amber-200 bg-amber-50 p-5">
              <div>
                <p className="font-extrabold text-amber-800">Payment not completed</p>
                <p className="text-sm text-amber-700">Your order is saved. Pay {money(order.currency, order.pricing.total)} to confirm it.</p>
              </div>
              <button type="button" onClick={() => setPaying(true)} className="inline-flex items-center gap-2 rounded-xl bg-theme-accent px-5 py-2.5 text-sm font-extrabold text-white hover:bg-theme-accent-hover">
                <CreditCard size={16} /> Pay now
              </button>
            </div>
          )}

          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h1 className="flex flex-wrap items-center gap-3 text-2xl font-extrabold text-protein-dark">Order {order.number} <OrderStatusBadge status={order.status} /></h1>
              <p className="text-sm text-protein-muted">Placed on {formatDate(order.createdAt, true)}</p>
            </div>
            {["payment_pending", "confirmed"].includes(order.status) && (
              <button type="button" onClick={() => setConfirmCancel(true)} className="inline-flex items-center gap-1.5 rounded-xl border border-red-200 bg-white px-4 py-2 text-sm font-bold text-red-600 hover:bg-red-50">
                <XCircle size={16} /> Cancel order
              </button>
            )}
          </div>

          <div className="grid gap-5 lg:grid-cols-[1fr_360px]">
            <div className="space-y-5">
              <Box icon={Truck} title="Track your order">
                {order.status !== "cancelled" && order.status !== "delivered" && (
                  <p className="mb-4 flex items-center gap-2 rounded-xl bg-protein-soft px-3 py-2 text-sm text-protein-dark">
                    <CalendarClock size={16} className="text-protein-green" /> Expected delivery by <b>{formatDate(order.estimatedDelivery)}</b>
                  </p>
                )}
                <OrderTimeline order={order} />
                {!order.trackingNo && order.status !== "cancelled" && (
                  <p className="mt-4 text-xs text-protein-muted">The courier tracking number appears here once the kit is shipped.</p>
                )}
              </Box>
              <div className="flex items-start gap-3 rounded-3xl border border-protein-border bg-white p-5 shadow-sm">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-theme-accent-soft text-theme-accent"><QrCode size={22} /></span>
                <div className="text-sm">
                  <p className="font-extrabold text-protein-dark">When your kit arrives</p>
                  <p className="text-protein-muted">Scan the QR code inside the box with the EatProtein app to activate the 21-day Family Health &amp; Happiness Game.</p>
                </div>
              </div>
            </div>

            <div className="space-y-5">
              <Box icon={Package} title="Order summary">
                <div className="flex gap-3">
                  <img src={familyGameImages.familyKitPreview} alt="" className="h-16 w-20 rounded-xl object-cover" />
                  <div className="text-sm"><p className="font-bold text-protein-dark">{order.item.name}</p><p className="text-protein-muted">Qty {order.item.quantity} × {money(order.currency, order.item.unitPrice)}</p></div>
                </div>
                <dl className="mt-4 space-y-1.5 text-sm">
                  <div className="flex justify-between"><dt className="text-protein-muted">MRP</dt><dd className="text-protein-muted line-through">{money(order.currency, order.pricing.mrpTotal)}</dd></div>
                  <div className="flex justify-between"><dt className="text-protein-muted">Discount</dt><dd className="font-bold text-[#3f9a17]">−{money(order.currency, order.pricing.discount)}</dd></div>
                  <div className="flex justify-between"><dt className="text-protein-muted">Delivery</dt><dd className="font-bold text-[#3f9a17]">{order.pricing.delivery ? money(order.currency, order.pricing.delivery) : "Free"}</dd></div>
                  <div className="flex justify-between border-t border-dashed border-protein-border pt-2 text-base font-extrabold text-protein-dark"><dt>Total</dt><dd>{money(order.currency, order.pricing.total)}</dd></div>
                </dl>
              </Box>
              <Box icon={MapPin} title="Delivery address">
                <p className="text-sm font-bold text-protein-dark">{order.address.fullName}</p>
                <p className="text-sm text-protein-muted">{order.address.line1}, {order.address.line2}{order.address.landmark ? `, near ${order.address.landmark}` : ""}</p>
                <p className="text-sm text-protein-muted">{order.address.city}, {order.address.state} {order.address.pincode}</p>
                <p className="text-sm text-protein-muted">+91 {order.address.phone}</p>
              </Box>
              <Box icon={CreditCard} title="Payment">
                <p className="flex items-center gap-2 text-sm text-protein-dark">
                  {order.payment.status === "paid" && <CheckCircle2 size={16} className="text-theme-sparkle" />}
                  {paymentLabel(order)}
                </p>
                {order.payment.reference && <p className="mt-1 text-xs text-protein-muted">Payment ID: {order.payment.reference}</p>}
              </Box>
            </div>
          </div>

          {confirmCancel && (
            <div className="fixed inset-0 z-[100002] flex items-center justify-center bg-black/50 p-4" role="dialog" aria-modal="true">
              <div className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-2xl">
                <p className="text-lg font-extrabold text-protein-dark">Cancel this order?</p>
                <p className="mt-1 text-sm text-protein-muted">
                  {order.payment.status === "paid" ? `${money(order.currency, order.pricing.total)} will be refunded to your original payment method in 5–7 working days.` : "Your order will be cancelled."}
                </p>
                <div className="mt-5 flex justify-end gap-2">
                  <button type="button" onClick={() => setConfirmCancel(false)} className="rounded-xl border border-protein-border px-4 py-2 text-sm font-bold text-protein-dark">Keep order</button>
                  <button type="button" onClick={doCancel} className="rounded-xl bg-red-600 px-4 py-2 text-sm font-bold text-white hover:bg-red-700">Cancel order</button>
                </div>
              </div>
            </div>
          )}

          <DemoPaymentModal
            open={paying}
            amount={order.pricing.total}
            currency={order.currency}
            method={order.payment.method}
            orderNumber={order.number}
            onSuccess={onPaid}
            onDismiss={() => setPaying(false)}
          />
        </>
      )}
    </ProteinClubLayout>
  );
}

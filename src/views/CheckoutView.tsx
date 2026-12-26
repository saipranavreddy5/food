import React from 'react';
import {
  CheckCircle2,
  Minus,
  Plus,
  ShoppingBasket,
  Trash2,
  Truck,
} from 'lucide-react';
import { DELIVERY_SLOTS } from '../data/catalog';
import { useStore } from '../context/StoreContext';
import { SafeImage } from '../components/SafeImage';

const TIP_OPTIONS = [3, 5, 8];

export const CheckoutView: React.FC = () => {
  const {
    route,
    cart,
    cartCount,
    cartSubtotal,
    selectedSlot,
    deliveryFee,
    tax,
    tip,
    orderTotal,
    address,
    dropoffNote,
    allowSubstitutions,
    lastOrder,
    setSelectedSlotId,
    setTip,
    setAddress,
    setDropoffNote,
    setAllowSubstitutions,
    updateItemQty,
    removeItem,
    placeOrder,
    navigate,
  } = useStore();

  if (route === 'confirmation' && lastOrder) {
    return (
      <main className="flex-1 max-w-3xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-12 flex flex-col gap-6 animate-screen-in">
        <div className="bg-light-surface-container-lowest rounded-xl p-8 shadow-sm flex flex-col gap-6">
          <div className="flex flex-col gap-3">
            <span className="inline-flex items-center gap-2 self-start px-3 py-1 rounded-full bg-success-container text-on-success-container font-label text-label-md">
              <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
              Order confirmed
            </span>
            <h1 className="font-display text-display-lg-mobile sm:text-headline-lg text-light-on-surface text-balance">
              Order {lastOrder.orderNumber} is packed for cold-chain delivery
            </h1>
            <p className="font-body text-body-lg text-light-on-surface-variant">
              Placed {lastOrder.placedAt} · Delivering to{' '}
              <span className="text-light-on-surface font-medium">{lastOrder.address}</span>
            </p>
          </div>

          <div className="bg-light-surface-container-low rounded-lg p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-start gap-3">
              <Truck className="w-5 h-5 text-light-primary mt-0.5 shrink-0" aria-hidden="true" />
              <div>
                <p className="font-title text-title-md text-light-on-surface">
                  {lastOrder.slotLabel}
                </p>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  {lastOrder.dropoffNote}
                </p>
              </div>
            </div>
            <span className="font-mono text-title-lg text-light-on-surface tabular-nums">
              ${lastOrder.total.toFixed(2)}
            </span>
          </div>

          <div className="divide-y divide-light-surface-container border-t border-b border-light-surface-container">
            {lastOrder.items.map((item) => (
              <div key={item.id} className="py-3 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-12 h-12 rounded-md overflow-hidden shrink-0 bg-light-surface-container-low">
                    <SafeImage
                      src={item.image}
                      alt={item.title}
                      fallbackLabel={item.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="min-w-0">
                    <p className="font-title text-body-md text-light-on-surface truncate">
                      {item.title}
                    </p>
                    <p className="font-body text-label-sm text-light-on-surface-variant">
                      Qty {item.quantity} · {item.subtitle}
                    </p>
                  </div>
                </div>
                <span className="font-mono text-mono-md text-light-on-surface tabular-nums shrink-0">
                  ${(item.unitPrice * item.quantity).toFixed(2)}
                </span>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => navigate('home')}
              className="px-5 py-3 rounded-md bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container transition-colors cursor-pointer"
            >
              Back to storefront
            </button>
            <button
              type="button"
              onClick={() => navigate('aisles', { aisle: 'all' })}
              className="px-5 py-3 rounded-md bg-light-secondary-container text-light-on-secondary-container font-label text-label-lg hover:bg-light-surface-variant transition-colors cursor-pointer"
            >
              Continue browsing aisles
            </button>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col gap-8 animate-screen-in">
      <h1 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface">
        Cart &amp; Delivery Slot
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Address, Delivery Slot, Cart Items */}
        <div className="lg:col-span-8 flex flex-col gap-6">
          {/* 1. Delivery Address */}
          <section
            aria-labelledby="address-heading"
            className="bg-light-surface-container-lowest rounded-lg p-6 shadow-sm flex flex-col gap-4"
          >
            <div className="flex flex-wrap items-center justify-between gap-4">
              <h2 id="address-heading" className="font-headline text-headline-md text-light-on-surface">
                1. Delivery Address
              </h2>
              <span className="px-3 py-1 rounded-full bg-success-container text-on-success-container font-label text-label-sm">
                Same-day eligible
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="flex flex-col gap-1.5">
                <span className="font-label text-label-md text-light-on-surface">
                  Street address
                </span>
                <input
                  type="text"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-md bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface font-body text-body-md focus:border-light-primary focus:ring-2 focus:ring-light-primary/20 focus:outline-none"
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="font-label text-label-md text-light-on-surface">
                  Drop-off note
                </span>
                <input
                  type="text"
                  value={dropoffNote}
                  onChange={(e) => setDropoffNote(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-md bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface font-body text-body-md focus:border-light-primary focus:ring-2 focus:ring-light-primary/20 focus:outline-none"
                />
              </label>
            </div>
          </section>

          {/* 2. Delivery Slot Selector */}
          <section
            aria-labelledby="slot-heading"
            className="bg-light-surface-container-lowest rounded-lg p-6 shadow-sm flex flex-col gap-4"
          >
            <div className="flex flex-col gap-1">
              <h2 id="slot-heading" className="font-headline text-headline-md text-light-on-surface">
                2. Choose a Delivery Slot
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant">
                Delivered in refrigerated Sai Pranav Reddy vans. Free on orders over $35.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {DELIVERY_SLOTS.map((slot) => {
                const selected = slot.id === selectedSlot.id;
                const slotFeeLabel =
                  slot.fee > 0
                    ? `$${slot.fee.toFixed(2)}`
                    : cartSubtotal >= 35 || cart.length === 0
                    ? 'Free'
                    : '$4.95';
                return (
                  <button
                    key={slot.id}
                    type="button"
                    onClick={() => setSelectedSlotId(slot.id)}
                    className={`rounded-lg p-4 text-left flex flex-col gap-1 transition-colors duration-150 cursor-pointer ${
                      selected
                        ? 'bg-light-secondary-container border-2 border-light-primary'
                        : 'bg-light-surface-container-low border border-transparent hover:bg-light-surface-container'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-title text-title-md text-light-on-surface">
                        {slot.label}
                      </span>
                      <span
                        className={`font-mono text-mono-sm tabular-nums shrink-0 ${
                          slotFeeLabel === 'Free' ? 'text-success' : 'text-light-on-surface'
                        }`}
                      >
                        {slotFeeLabel}
                      </span>
                    </div>
                    <span
                      className={`font-body text-label-sm ${
                        selected ? 'text-light-on-secondary-container' : 'text-light-on-surface-variant'
                      }`}
                    >
                      {slot.detail}
                    </span>
                  </button>
                );
              })}
            </div>
          </section>

          {/* 3. Cart Items */}
          <section
            aria-labelledby="items-heading"
            className="bg-light-surface-container-lowest rounded-lg p-6 shadow-sm flex flex-col gap-4"
          >
            <div className="flex flex-wrap items-center justify-between gap-4">
              <h2 id="items-heading" className="font-headline text-headline-md text-light-on-surface tabular-nums">
                3. Your Cart ({cartCount} item{cartCount === 1 ? '' : 's'})
              </h2>
              <label className="inline-flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={allowSubstitutions}
                  onChange={(e) => setAllowSubstitutions(e.target.checked)}
                  className="w-4 h-4 rounded-[4px] border border-light-outline text-light-primary focus:ring-light-primary"
                />
                <span className="font-label text-label-md text-light-on-surface-variant">
                  Allow smart substitutions
                </span>
              </label>
            </div>

            {cart.length === 0 ? (
              <div className="py-10 text-center flex flex-col items-center gap-3">
                <ShoppingBasket className="w-8 h-8 text-light-on-surface-variant/60" aria-hidden="true" />
                <p className="font-title text-title-md text-light-on-surface">
                  Your basket is empty
                </p>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  Browse peak-season produce or add a one-click dinner kit to fill your cart.
                </p>
                <button
                  type="button"
                  onClick={() => navigate('aisles', { aisle: 'all' })}
                  className="mt-1 px-5 py-2.5 rounded-md bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container transition-colors cursor-pointer"
                >
                  Shop fresh aisles
                </button>
              </div>
            ) : (
              <div className="divide-y divide-light-surface-container">
                {cart.map((item) => (
                  <div
                    key={item.id}
                    className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    <button
                      type="button"
                      onClick={() => navigate('product', { productId: item.productId })}
                      className="flex items-center gap-4 text-left cursor-pointer group min-w-0"
                    >
                      <div className="w-16 h-16 rounded-md overflow-hidden bg-light-surface-container-low shrink-0">
                        <SafeImage
                          src={item.image}
                          alt={item.title}
                          fallbackLabel={item.title}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="min-w-0">
                        <h3 className="font-title text-title-md text-light-on-surface group-hover:text-light-primary transition-colors">
                          {item.title}
                        </h3>
                        <p className="font-body text-body-md text-light-on-surface-variant">
                          {item.subtitle}
                          {item.quantity > 1 ? ` (×${item.quantity})` : ''}
                        </p>
                      </div>
                    </button>

                    <div className="flex items-center justify-between sm:justify-end gap-4 shrink-0">
                      <div className="inline-flex items-center rounded-md border border-light-outline-variant bg-light-surface-container-lowest">
                        <button
                          type="button"
                          onClick={() => updateItemQty(item.id, -1)}
                          aria-label={`Decrease quantity of ${item.title}`}
                          className="w-8 h-8 inline-flex items-center justify-center text-light-on-surface hover:bg-light-surface-container-low rounded-l-md cursor-pointer"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="w-7 text-center font-mono text-mono-sm text-light-on-surface tabular-nums">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateItemQty(item.id, 1)}
                          aria-label={`Increase quantity of ${item.title}`}
                          className="w-8 h-8 inline-flex items-center justify-center text-light-on-surface hover:bg-light-surface-container-low rounded-r-md cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <span className="font-mono text-mono-md text-light-on-surface tabular-nums min-w-[64px] text-right">
                        ${(item.unitPrice * item.quantity).toFixed(2)}
                      </span>

                      <button
                        type="button"
                        onClick={() => removeItem(item.id)}
                        aria-label={`Remove ${item.title}`}
                        className="text-light-on-surface-variant hover:text-light-error transition-colors p-1 cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>

        {/* Right Column: Sticky Order Summary */}
        <aside
          aria-label="Order summary"
          className="lg:col-span-4 bg-light-surface-container-lowest rounded-lg p-6 shadow-sm flex flex-col gap-5 sticky top-6"
        >
          <h2 className="font-headline text-headline-md text-light-on-surface">
            Order Summary
          </h2>

          <dl className="flex flex-col gap-3 border-b border-light-outline-variant pb-4">
            <div className="flex items-center justify-between">
              <dt className="font-body text-body-md text-light-on-surface-variant">
                Groceries subtotal
              </dt>
              <dd className="font-mono text-mono-md text-light-on-surface tabular-nums">
                ${cartSubtotal.toFixed(2)}
              </dd>
            </div>
            <div className="flex items-center justify-between">
              <dt className="font-body text-body-md text-light-on-surface-variant">
                Refrigerated delivery
              </dt>
              <dd
                className={`font-mono text-mono-md tabular-nums ${
                  deliveryFee === 0 ? 'text-success' : 'text-light-on-surface'
                }`}
              >
                {deliveryFee === 0 ? 'Free' : `$${deliveryFee.toFixed(2)}`}
              </dd>
            </div>
            <div className="flex items-center justify-between">
              <dt className="font-body text-body-md text-light-on-surface-variant">
                Estimated tax
              </dt>
              <dd className="font-mono text-mono-md text-light-on-surface tabular-nums">
                ${tax.toFixed(2)}
              </dd>
            </div>
          </dl>

          {/* Driver Tip */}
          <div className="flex flex-col gap-2.5">
            <div className="flex items-center justify-between">
              <span className="font-label text-label-md text-light-on-surface">
                Driver tip (100% goes to courier)
              </span>
              <span className="font-mono text-mono-sm text-light-on-surface tabular-nums">
                ${tip.toFixed(2)}
              </span>
            </div>
            <div className="grid grid-cols-3 gap-2">
              {TIP_OPTIONS.map((amount) => {
                const active = tip === amount;
                return (
                  <button
                    key={amount}
                    type="button"
                    onClick={() => setTip(amount)}
                    className={`py-2 rounded-md font-mono text-mono-sm tabular-nums transition-colors cursor-pointer ${
                      active
                        ? 'bg-light-primary text-light-on-primary'
                        : 'bg-light-surface-container-low text-light-on-surface hover:bg-light-surface-container'
                    }`}
                  >
                    ${amount}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex items-baseline justify-between pt-2 border-t border-light-outline-variant">
            <span className="font-title text-title-lg text-light-on-surface">Total</span>
            <span className="font-mono text-headline-md text-light-on-surface tabular-nums">
              ${orderTotal.toFixed(2)}
            </span>
          </div>

          <button
            type="button"
            disabled={cart.length === 0}
            onClick={placeOrder}
            className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-md bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-150 cursor-pointer"
          >
            <span className="tabular-nums">
              {cart.length === 0 ? 'Add items to checkout' : `Place order · $${orderTotal.toFixed(2)}`}
            </span>
          </button>

          <p className="font-body text-label-sm text-light-on-surface-variant text-center">
            Free reusable insulated bags · No plastic produce sleeves
          </p>
        </aside>
      </div>
    </main>
  );
};

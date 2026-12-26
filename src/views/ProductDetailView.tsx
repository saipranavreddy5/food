import React, { useEffect, useState } from 'react';
import {
  Minus,
  Plus,
  ShoppingCart,
  Snowflake,
  Sprout,
  Star,
} from 'lucide-react';
import { AISLES, PRODUCTS } from '../data/catalog';
import { useStore } from '../context/StoreContext';
import { SafeImage } from '../components/SafeImage';
import { ProductCard } from '../components/ProductCard';

export const ProductDetailView: React.FC = () => {
  const { selectedProductId, navigate, addProduct } = useStore();
  const product = PRODUCTS.find((p) => p.id === selectedProductId) ?? PRODUCTS[0];

  const [qty, setQty] = useState(1);
  const [cadence, setCadence] = useState<'once' | 'sub'>('once');

  useEffect(() => {
    setQty(1);
    setCadence('once');
  }, [product.id]);

  const aisleMeta = AISLES.find((a) => a.id === product.category);
  const subPrice = Number((product.price * 0.9).toFixed(2));
  const unitPrice = cadence === 'sub' ? subPrice : product.price;
  const lineTotal = unitPrice * qty;

  const related = PRODUCTS.filter((p) => p.id !== product.id).slice(0, 4);

  return (
    <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col gap-10 animate-screen-in">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 font-label text-label-md text-light-on-surface-variant">
        <button
          type="button"
          onClick={() => navigate('home')}
          className="hover:text-light-on-surface cursor-pointer"
        >
          Home
        </button>
        <span aria-hidden="true">/</span>
        <button
          type="button"
          onClick={() => navigate('aisles', { aisle: product.category })}
          className="hover:text-light-on-surface cursor-pointer"
        >
          {aisleMeta?.name ?? 'Fresh Aisles'}
        </button>
        <span aria-hidden="true">/</span>
        <span className="text-light-on-surface">{product.title}</span>
      </nav>

      {/* Product Hero */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
        <div className="lg:col-span-6 bg-light-surface-container-lowest rounded-xl p-5 sm:p-6 shadow-sm">
          <div className="aspect-square rounded-lg overflow-hidden bg-light-surface-container-low">
            <SafeImage
              src={product.image}
              alt={product.title}
              fallbackLabel={product.title}
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        <div className="lg:col-span-6 flex flex-col gap-6">
          <div className="flex flex-col gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className={`px-3 py-1 rounded-full font-label text-label-md ${
                  product.badgeTone === 'success'
                    ? 'bg-success-container text-on-success-container'
                    : product.badgeTone === 'tertiary'
                    ? 'bg-light-tertiary-container text-light-on-tertiary-container'
                    : 'bg-light-secondary-container text-light-on-secondary-container'
                }`}
              >
                {product.badgeLabel === 'Organic' ? 'USDA Organic' : product.badgeLabel}
              </span>
              {product.secondaryBadge && (
                <span className="px-3 py-1 rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-md">
                  {product.secondaryBadge}
                </span>
              )}
            </div>

            <h1 className="font-display text-display-lg-mobile lg:text-headline-lg text-light-on-surface text-balance">
              {product.title}
            </h1>

            <div className="flex flex-wrap items-center gap-3">
              <span className="font-body text-body-md text-light-on-surface-variant">
                {product.farmLine} · {product.unitSize}
              </span>
              <span className="inline-flex items-center gap-1 font-label text-label-md text-light-on-surface tabular-nums">
                <Star className="w-4 h-4 fill-accent text-accent" aria-hidden="true" />
                {product.rating.toFixed(1)} ({product.reviewCount})
              </span>
            </div>
          </div>

          <div className="flex items-baseline gap-3">
            <span className="font-mono text-headline-md text-light-on-surface tabular-nums">
              ${unitPrice.toFixed(2)}
            </span>
            <span className="font-mono text-mono-md text-light-on-surface-variant tabular-nums">
              {product.unitPriceLabel}
            </span>
          </div>

          <p className="font-body text-body-lg text-light-on-surface-variant text-pretty max-w-prose">
            {product.description}
          </p>

          {/* Purchase Cadence Toggle */}
          <div className="bg-light-surface-container-low rounded-lg p-4 flex flex-col gap-3">
            <span className="font-label text-label-md text-light-on-surface">
              Purchase frequency
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setCadence('once')}
                className={`px-4 py-2.5 rounded-md bg-light-surface-container-lowest font-label text-label-md text-left cursor-pointer transition-colors ${
                  cadence === 'once'
                    ? 'border-2 border-light-primary text-light-on-surface'
                    : 'border border-light-outline-variant text-light-on-surface-variant hover:border-light-outline'
                }`}
              >
                <span className="tabular-nums">One-time · ${product.price.toFixed(2)}</span>
              </button>
              <button
                type="button"
                onClick={() => setCadence('sub')}
                className={`px-4 py-2.5 rounded-md bg-light-surface-container-lowest font-label text-label-md text-left cursor-pointer transition-colors ${
                  cadence === 'sub'
                    ? 'border-2 border-light-primary text-light-on-surface'
                    : 'border border-light-outline-variant text-light-on-surface-variant hover:border-light-outline'
                }`}
              >
                <span className="tabular-nums">
                  Every 2 weeks · ${subPrice.toFixed(2)} (-10%)
                </span>
              </button>
            </div>
          </div>

          {/* Quantity Stepper & Add to Cart */}
          <div className="flex flex-wrap items-center gap-4 pt-1">
            <div className="inline-flex items-center rounded-md bg-light-surface-container-lowest border border-light-outline-variant">
              <button
                type="button"
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                aria-label="Decrease quantity"
                className="w-11 h-11 inline-flex items-center justify-center text-light-on-surface hover:bg-light-surface-container-low rounded-l-md cursor-pointer"
              >
                <Minus className="w-4 h-4" aria-hidden="true" />
              </button>
              <span className="w-10 text-center font-mono text-mono-md text-light-on-surface tabular-nums">
                {qty}
              </span>
              <button
                type="button"
                onClick={() => setQty((q) => q + 1)}
                aria-label="Increase quantity"
                className="w-11 h-11 inline-flex items-center justify-center text-light-on-surface hover:bg-light-surface-container-low rounded-r-md cursor-pointer"
              >
                <Plus className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <button
              type="button"
              onClick={() => addProduct(product, qty, cadence)}
              className="flex-1 min-w-[200px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded-md bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container transition-colors duration-150 cursor-pointer"
            >
              <ShoppingCart className="w-4 h-4" aria-hidden="true" />
              <span className="tabular-nums">Add to cart · ${lineTotal.toFixed(2)}</span>
            </button>
          </div>
        </div>
      </section>

      {/* Nutrition Facts & Storage Details */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-6 bg-light-surface-container-lowest rounded-lg p-6 shadow-sm flex flex-col gap-4">
          <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-light-outline-variant pb-3">
            <h2 className="font-headline text-headline-md text-light-on-surface">
              Nutrition Facts
            </h2>
            <span className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums">
              {product.servingSize}
            </span>
          </div>

          <dl className="divide-y divide-light-surface-container">
            {product.nutrition.map((row) => (
              <div key={row.label} className="py-2.5 flex items-center justify-between gap-4">
                <dt
                  className={
                    row.strong
                      ? 'font-title text-title-md text-light-on-surface'
                      : row.indented
                      ? 'font-body text-body-md text-light-on-surface-variant pl-4'
                      : 'font-body text-body-md text-light-on-surface'
                  }
                >
                  {row.label}
                </dt>
                <dd
                  className={`font-mono text-light-on-surface tabular-nums ${
                    row.indented ? 'text-mono-sm' : 'text-mono-md'
                  }`}
                >
                  {row.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="lg:col-span-6 bg-light-surface-container-low rounded-lg p-6 flex flex-col gap-5">
          <h2 className="font-headline text-headline-md text-light-on-surface">
            Sourcing &amp; Storage
          </h2>
          <div className="flex flex-col gap-4">
            <div className="flex items-start gap-3">
              <Sprout className="w-5 h-5 text-light-primary mt-0.5 shrink-0" aria-hidden="true" />
              <div>
                <h3 className="font-title text-title-md text-light-on-surface">
                  {product.sourcingTitle}
                </h3>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  {product.sourcingDetail}
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Snowflake className="w-5 h-5 text-light-primary mt-0.5 shrink-0" aria-hidden="true" />
              <div>
                <h3 className="font-title text-title-md text-light-on-surface">
                  {product.storageTitle}
                </h3>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  {product.storageDetail}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related Picks */}
      <section aria-labelledby="related-heading" className="flex flex-col gap-5 pt-2">
        <div className="flex items-baseline justify-between gap-4">
          <h2 id="related-heading" className="font-headline text-headline-md text-light-on-surface">
            Pairs nicely with
          </h2>
          <button
            type="button"
            onClick={() => navigate('aisles', { aisle: 'all' })}
            className="font-label text-label-lg text-light-primary hover:underline cursor-pointer"
          >
            Browse all
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 items-stretch">
          {related.map((item) => (
            <ProductCard key={item.id} product={item} />
          ))}
        </div>
      </section>
    </main>
  );
};

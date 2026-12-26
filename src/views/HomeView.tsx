import React from 'react';
import {
  ArrowRight,
  ChefHat,
  Croissant,
  Egg,
  Fish,
  Leaf,
  Package,
  ShoppingCart,
  Utensils,
} from 'lucide-react';
import {
  AISLES,
  HERO_BUNDLE,
  PRODUCTS,
  RESTOCK_ITEMS,
  WEEKLY_RECIPES,
} from '../data/catalog';
import { AisleMeta } from '../types';
import { useStore } from '../context/StoreContext';
import { ProductCard } from '../components/ProductCard';
import { SafeImage } from '../components/SafeImage';

const aisleIcons: Record<AisleMeta['icon'], React.ReactNode> = {
  leaf: <Leaf className="w-5 h-5" aria-hidden="true" />,
  fish: <Fish className="w-5 h-5" aria-hidden="true" />,
  egg: <Egg className="w-5 h-5" aria-hidden="true" />,
  croissant: <Croissant className="w-5 h-5" aria-hidden="true" />,
  package: <Package className="w-5 h-5" aria-hidden="true" />,
  utensils: <Utensils className="w-5 h-5" aria-hidden="true" />,
};

export const HomeView: React.FC = () => {
  const { navigate, addBundle, addProduct, reorderAllRestock } = useStore();
  const harvestProducts = PRODUCTS.filter((p) => p.harvestPick);

  return (
    <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col gap-12 animate-screen-in">
      {/* Meal-Plan First Hero Banner */}
      <section
        aria-labelledby="hero-heading"
        className="bg-light-surface-container-lowest rounded-xl overflow-hidden shadow-sm grid grid-cols-1 lg:grid-cols-12 items-stretch"
      >
        <div className="lg:col-span-6 p-7 sm:p-8 lg:p-10 flex flex-col justify-between gap-6">
          <div className="flex flex-col gap-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-light-tertiary-container text-light-on-tertiary-container font-label text-label-md">
                <ChefHat className="w-3.5 h-3.5" aria-hidden="true" />
                {HERO_BUNDLE.tag}
              </span>
              {HERO_BUNDLE.meta && (
                <span className="inline-flex items-center px-3 py-1 rounded-full bg-light-surface-container-low text-light-on-surface-variant font-label text-label-md">
                  {HERO_BUNDLE.meta}
                </span>
              )}
            </div>

            <h1
              id="hero-heading"
              className="font-display text-display-lg-mobile lg:text-display-lg text-light-on-surface text-balance"
            >
              {HERO_BUNDLE.title}
            </h1>

            <p className="font-body text-body-lg text-light-on-surface-variant text-pretty max-w-prose">
              {HERO_BUNDLE.description}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3.5 pt-2">
            <button
              type="button"
              onClick={() => addBundle(HERO_BUNDLE)}
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-md bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
            >
              <ShoppingCart className="w-4 h-4" aria-hidden="true" />
              <span className="tabular-nums">
                Add all {HERO_BUNDLE.itemCount} ingredients · ${HERO_BUNDLE.bundlePrice.toFixed(2)}
              </span>
            </button>

            <button
              type="button"
              onClick={() => navigate('aisles', { aisle: 'all' })}
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-md bg-light-secondary-container text-light-on-secondary-container font-label text-label-lg hover:bg-light-surface-variant transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
            >
              <span>Browse fresh aisles</span>
            </button>
          </div>
        </div>

        <div className="lg:col-span-6 min-h-[280px] sm:min-h-[340px] lg:min-h-[420px] relative bg-light-surface-container-low">
          <SafeImage
            src={HERO_BUNDLE.image}
            alt={HERO_BUNDLE.alt}
            fallbackLabel={HERO_BUNDLE.title}
            className="w-full h-full object-cover"
          />
        </div>
      </section>

      {/* Curated Aisles Shortcut Strip */}
      <section aria-labelledby="aisles-heading" className="flex flex-col gap-5">
        <div className="flex items-baseline justify-between gap-4">
          <h2 id="aisles-heading" className="font-headline text-headline-md text-light-on-surface">
            Shop by aisle
          </h2>
          <button
            type="button"
            onClick={() => navigate('aisles', { aisle: 'all' })}
            className="font-label text-label-lg text-light-primary hover:underline inline-flex items-center gap-1 cursor-pointer whitespace-nowrap"
          >
            View all aisles
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 items-stretch">
          {AISLES.map((aisle) => (
            <button
              key={aisle.id}
              type="button"
              onClick={() => navigate('aisles', { aisle: aisle.id })}
              className="bg-light-surface-container-lowest rounded-lg p-4 shadow-sm hover:bg-light-surface-container-low transition-colors duration-150 flex flex-col gap-2 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
            >
              <span
                className={`w-10 h-10 rounded-full inline-flex items-center justify-center ${
                  aisle.tone === 'tertiary'
                    ? 'bg-light-tertiary-container text-light-on-tertiary-container'
                    : 'bg-light-secondary-container text-light-on-secondary-container'
                }`}
              >
                {aisleIcons[aisle.icon]}
              </span>
              <h3 className="font-title text-title-md text-light-on-surface">
                {aisle.name}
              </h3>
              <p className="font-body text-label-sm text-light-on-surface-variant">
                {aisle.subtitle}
              </p>
            </button>
          ))}
        </div>
      </section>

      {/* Fast Weekly Pantry Restock Strip */}
      <section
        id="restock"
        aria-labelledby="restock-heading"
        className="bg-light-surface-container-low rounded-xl p-6 lg:p-8 flex flex-col gap-6 scroll-mt-24"
      >
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-col gap-1">
            <h2 id="restock-heading" className="font-headline text-headline-md text-light-on-surface">
              Your weekly restock
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant">
              Staples you ordered in the last 14 days—ready for one-click reorder.
            </p>
          </div>
          <button
            type="button"
            onClick={reorderAllRestock}
            className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-md bg-light-secondary-container text-light-on-secondary-container font-label text-label-lg hover:bg-light-surface-variant transition-colors duration-150 cursor-pointer whitespace-nowrap"
          >
            <span className="tabular-nums">Reorder all 4 · $27.95</span>
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 items-stretch">
          {RESTOCK_ITEMS.map((item) => {
            const product = PRODUCTS.find((p) => p.id === item.productId);
            return (
              <article
                key={item.productId}
                className="bg-light-surface-container-lowest rounded-lg p-4 shadow-sm flex flex-col justify-between gap-3 h-full"
              >
                <button
                  type="button"
                  onClick={() => navigate('product', { productId: item.productId })}
                  className="flex items-center gap-3.5 text-left cursor-pointer group"
                >
                  <div className="w-16 h-16 rounded-md overflow-hidden shrink-0 bg-light-surface-container-low">
                    <SafeImage
                      src={item.image}
                      alt={item.title}
                      fallbackLabel={item.title}
                      className="w-full h-full object-cover transition-transform duration-200 group-hover:scale-105"
                    />
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-title text-title-md text-light-on-surface group-hover:text-light-primary transition-colors">
                      {item.title}
                    </h3>
                    <p className="font-body text-label-sm text-light-on-surface-variant">
                      {item.subtitle}
                    </p>
                  </div>
                </button>

                <div className="flex items-center justify-between pt-1">
                  <span className="font-mono text-mono-md text-light-on-surface tabular-nums">
                    ${item.price.toFixed(2)}
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      if (product) addProduct(product, 1, 'once', item.price, item.subtitle);
                    }}
                    className="px-3.5 py-1.5 rounded-md bg-light-primary text-light-on-primary font-label text-label-md hover:bg-light-primary-container transition-colors duration-150 cursor-pointer"
                  >
                    + Add
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Fresh Local & Organic Produce Grid */}
      <section aria-labelledby="produce-heading" className="flex flex-col gap-6">
        <div className="flex flex-wrap items-baseline justify-between gap-4">
          <div className="flex flex-col gap-1">
            <h2 id="produce-heading" className="font-headline text-headline-md text-light-on-surface">
              Peak harvest this week
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant">
              Picked within 48 hours from coastal and valley farms.
            </p>
          </div>
          <button
            type="button"
            onClick={() => navigate('aisles', { aisle: 'produce' })}
            className="font-label text-label-lg text-light-primary hover:underline inline-flex items-center gap-1 cursor-pointer whitespace-nowrap"
          >
            Shop all produce
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 items-stretch">
          {harvestProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Shoppable Weeknight Recipes */}
      <section id="recipes" aria-labelledby="recipes-heading" className="flex flex-col gap-6 scroll-mt-24">
        <div className="flex items-baseline justify-between gap-4">
          <div className="flex flex-col gap-1">
            <h2 id="recipes-heading" className="font-headline text-headline-md text-light-on-surface">
              Cook this week
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant">
              Add every ingredient to your cart in a single tap—swap out anything you already have.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
          {WEEKLY_RECIPES.map((recipe) => (
            <article
              key={recipe.id}
              className="bg-light-surface-container-lowest rounded-lg overflow-hidden shadow-sm grid grid-cols-1 sm:grid-cols-12 h-full"
            >
              <button
                type="button"
                onClick={() => navigate('product', { productId: recipe.productId })}
                className="sm:col-span-5 bg-light-surface-container-low min-h-[200px] overflow-hidden cursor-pointer group"
                aria-label={`View recipe details for ${recipe.title}`}
              >
                <SafeImage
                  src={recipe.image}
                  alt={recipe.alt}
                  fallbackLabel={recipe.title}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </button>

              <div className="sm:col-span-7 p-5 flex flex-col justify-between gap-4">
                <div className="flex flex-col gap-2">
                  <div className="flex items-center gap-2">
                    <span
                      className={`px-2.5 py-0.5 rounded-full font-label text-label-sm ${
                        recipe.tagTone === 'success'
                          ? 'bg-success-container text-on-success-container'
                          : 'bg-light-tertiary-container text-light-on-tertiary-container'
                      }`}
                    >
                      {recipe.tag}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => navigate('product', { productId: recipe.productId })}
                    className="text-left font-headline text-headline-md text-light-on-surface hover:text-light-primary transition-colors cursor-pointer"
                  >
                    {recipe.title}
                  </button>
                  <p className="font-body text-body-md text-light-on-surface-variant">
                    {recipe.description}
                  </p>
                </div>

                <div className="flex items-center justify-between gap-3 pt-2">
                  <span className="font-mono text-mono-md text-light-on-surface tabular-nums">
                    ${recipe.bundlePrice.toFixed(2)}{' '}
                    <span className="text-mono-sm text-light-on-surface-variant font-normal">
                      ({recipe.itemCount} items)
                    </span>
                  </span>
                  <button
                    type="button"
                    onClick={() => addBundle(recipe)}
                    className="px-4 py-2 rounded-md bg-light-primary text-light-on-primary font-label text-label-md hover:bg-light-primary-container transition-colors duration-150 whitespace-nowrap cursor-pointer"
                  >
                    Add ingredients
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
};

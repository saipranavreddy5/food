import React, { useMemo, useState } from 'react';
import { ChevronDown, X } from 'lucide-react';
import { PRODUCTS } from '../data/catalog';
import { AisleCategory, DeliveryWindowId, DietaryTag, SortOption } from '../types';
import { useStore } from '../context/StoreContext';
import { ProductCard } from '../components/ProductCard';

const CATEGORY_TABS: Array<{ id: AisleCategory; label: string }> = [
  { id: 'all', label: 'All Aisles' },
  { id: 'produce', label: 'Fresh Produce' },
  { id: 'seafood', label: 'Seafood & Meat' },
  { id: 'dairy', label: 'Dairy & Eggs' },
  { id: 'bakery', label: 'Artisan Bakery' },
  { id: 'pantry', label: 'Pantry Staples' },
  { id: 'meal-kits', label: 'Meal Kits' },
];

const DIETARY_OPTIONS: Array<{ value: DietaryTag; label: string }> = [
  { value: 'organic', label: 'Certified Organic' },
  { value: 'local', label: 'Local California Farm' },
  { value: 'wild', label: 'Wild-Caught / Pasture' },
];

export const AislesView: React.FC = () => {
  const { activeAisle, setActiveAisle, searchQuery, setSearchQuery } = useStore();
  const [selectedTags, setSelectedTags] = useState<DietaryTag[]>([]);
  const [deliveryWindow, setDeliveryWindow] = useState<DeliveryWindowId>('same-day');
  const [showDeliveryChip, setShowDeliveryChip] = useState<boolean>(true);
  const [sortBy, setSortBy] = useState<SortOption>('featured');

  const toggleTag = (tag: DietaryTag) => {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );
  };

  const clearAllFilters = () => {
    setActiveAisle('all');
    setSearchQuery('');
    setSelectedTags([]);
    setDeliveryWindow('same-day');
    setShowDeliveryChip(true);
    setSortBy('featured');
  };

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = PRODUCTS.filter((p) => {
      const matchCat = activeAisle === 'all' || p.category === activeAisle;
      const matchQuery =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.origin.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q);
      const matchTags = selectedTags.every((t) => p.tags.includes(t));
      const matchDelivery = deliveryWindow === 'tomorrow' || p.sameDayEligible;
      return matchCat && matchQuery && matchTags && matchDelivery;
    });

    if (sortBy === 'price-asc') {
      return [...list].sort((a, b) => a.price - b.price);
    }
    if (sortBy === 'unit-price') {
      return [...list].sort((a, b) => a.unitPrice - b.unitPrice);
    }
    return list;
  }, [activeAisle, searchQuery, selectedTags, deliveryWindow, sortBy]);

  const hasActiveChips =
    showDeliveryChip || selectedTags.length > 0 || searchQuery.trim().length > 0;

  return (
    <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col gap-6 animate-screen-in">
      {/* Page Title & Aisle Category Tabs */}
      <div className="flex flex-col gap-4">
        <div className="flex flex-wrap items-baseline justify-between gap-4">
          <h1 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface">
            Fresh Aisles
          </h1>
          <p className="font-body text-body-md text-light-on-surface-variant tabular-nums">
            Showing {filteredProducts.length} item{filteredProducts.length === 1 ? '' : 's'}
          </p>
        </div>

        <div
          className="flex flex-wrap items-center gap-2"
          role="tablist"
          aria-label="Aisle categories"
        >
          {CATEGORY_TABS.map((tab) => {
            const active = activeAisle === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveAisle(tab.id)}
                className={`px-4 py-2 rounded-full font-label text-label-md transition-colors duration-150 cursor-pointer whitespace-nowrap ${
                  active
                    ? 'bg-light-primary text-light-on-primary'
                    : 'bg-light-surface-container-low text-light-on-surface hover:bg-light-surface-container'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Sidebar Filters + Product Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Filter Sidebar */}
        <aside
          aria-label="Product filters"
          className="lg:col-span-3 bg-light-surface-container-low rounded-lg p-5 flex flex-col gap-6"
        >
          <div className="flex items-center justify-between">
            <h2 className="font-title text-title-md text-light-on-surface">Filters</h2>
            <button
              type="button"
              onClick={clearAllFilters}
              className="font-label text-label-md text-light-primary hover:underline cursor-pointer"
            >
              Clear all
            </button>
          </div>

          <fieldset className="flex flex-col gap-2.5">
            <legend className="font-label text-label-md text-light-on-surface-variant mb-1">
              Sourcing &amp; Dietary
            </legend>
            {DIETARY_OPTIONS.map((opt) => (
              <label key={opt.value} className="flex items-center gap-2.5 cursor-pointer">
                <input
                  type="checkbox"
                  checked={selectedTags.includes(opt.value)}
                  onChange={() => toggleTag(opt.value)}
                  className="w-4 h-4 rounded-[4px] border border-light-outline text-light-primary focus:ring-light-primary"
                />
                <span className="font-body text-body-md text-light-on-surface">
                  {opt.label}
                </span>
              </label>
            ))}
          </fieldset>

          <fieldset className="flex flex-col gap-2.5">
            <legend className="font-label text-label-md text-light-on-surface-variant mb-1">
              Delivery Window
            </legend>
            <label className="flex items-center gap-2.5 cursor-pointer">
              <input
                type="radio"
                name="delivery"
                checked={deliveryWindow === 'same-day'}
                onChange={() => {
                  setDeliveryWindow('same-day');
                  setShowDeliveryChip(true);
                }}
                className="w-4 h-4 border-light-outline text-light-primary focus:ring-light-primary"
              />
              <span className="font-body text-body-md text-light-on-surface">
                Same-day (Today 4–6 PM)
              </span>
            </label>
            <label className="flex items-center gap-2.5 cursor-pointer">
              <input
                type="radio"
                name="delivery"
                checked={deliveryWindow === 'tomorrow'}
                onChange={() => {
                  setDeliveryWindow('tomorrow');
                  setShowDeliveryChip(true);
                }}
                className="w-4 h-4 border-light-outline text-light-primary focus:ring-light-primary"
              />
              <span className="font-body text-body-md text-light-on-surface">
                Tomorrow morning
              </span>
            </label>
          </fieldset>
        </aside>

        {/* Main Catalog Column */}
        <div className="lg:col-span-9 flex flex-col gap-5">
          {/* Active Filter Chips & Sort */}
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-2 min-h-[32px]">
              {hasActiveChips && showDeliveryChip && (
                <span className="inline-flex items-center gap-1.5 pl-3.5 pr-2 py-1 rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-md">
                  <span>
                    {deliveryWindow === 'same-day' ? 'Same-day delivery' : 'Tomorrow morning'}
                  </span>
                  <button
                    type="button"
                    aria-label="Remove delivery window chip"
                    onClick={() => setShowDeliveryChip(false)}
                    className="inline-flex items-center justify-center w-5 h-5 rounded-full hover:bg-light-surface-variant cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </span>
              )}

              {selectedTags.map((tag) => {
                const label = DIETARY_OPTIONS.find((d) => d.value === tag)?.label ?? tag;
                return (
                  <span
                    key={tag}
                    className="inline-flex items-center gap-1.5 pl-3.5 pr-2 py-1 rounded-full bg-light-surface-container text-light-on-surface font-label text-label-md"
                  >
                    <span>{label}</span>
                    <button
                      type="button"
                      aria-label={`Remove ${label} filter`}
                      onClick={() => toggleTag(tag)}
                      className="inline-flex items-center justify-center w-5 h-5 rounded-full hover:bg-light-surface-container-highest cursor-pointer"
                    >
                      <X className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </span>
                );
              })}

              {searchQuery.trim() && (
                <span className="inline-flex items-center gap-1.5 pl-3.5 pr-2 py-1 rounded-full bg-light-tertiary-container text-light-on-tertiary-container font-label text-label-md">
                  <span>Search: “{searchQuery.trim()}”</span>
                  <button
                    type="button"
                    aria-label="Clear search query"
                    onClick={() => setSearchQuery('')}
                    className="inline-flex items-center justify-center w-5 h-5 rounded-full hover:bg-black/10 cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </span>
              )}
            </div>

            <label className="flex items-center gap-2 shrink-0">
              <span className="font-label text-label-md text-light-on-surface-variant whitespace-nowrap">
                Sort by
              </span>
              <div className="relative">
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as SortOption)}
                  className="appearance-none rounded-md bg-light-surface-container-lowest border border-light-outline-variant font-body text-body-md text-light-on-surface py-1.5 pl-3 pr-9 focus:border-light-primary focus:ring-2 focus:ring-light-primary/20 focus:outline-none cursor-pointer"
                >
                  <option value="featured">Seasonal Favorites</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="unit-price">Unit Price</option>
                </select>
                <ChevronDown
                  className="w-4 h-4 text-light-on-surface-variant absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
              </div>
            </label>
          </div>

          {/* Product Grid */}
          {filteredProducts.length === 0 ? (
            <div className="bg-light-surface-container-lowest rounded-lg p-10 text-center flex flex-col items-center gap-3 shadow-sm">
              <h3 className="font-headline text-headline-md text-light-on-surface">
                No matching groceries
              </h3>
              <p className="font-body text-body-md text-light-on-surface-variant max-w-sm">
                Try clearing a dietary filter or switching to All Aisles to browse this week&apos;s harvest.
              </p>
              <button
                type="button"
                onClick={clearAllFilters}
                className="mt-2 px-5 py-2.5 rounded-md bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container transition-colors cursor-pointer"
              >
                Reset filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 items-stretch">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </div>
    </main>
  );
};

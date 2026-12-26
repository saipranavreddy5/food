import React, { useState } from 'react';
import {
  ArrowLeft,
  Lock,
  Menu,
  Sailboat,
  Search,
  ShoppingBasket,
  Truck,
  X,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';

export const Header: React.FC = () => {
  const {
    route,
    searchQuery,
    cartCount,
    cartSubtotal,
    selectedSlot,
    navigate,
    setSearchQuery,
  } = useStore();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  if (route === 'checkout' || route === 'confirmation') {
    return (
      <header className="bg-light-surface-container-lowest border-b border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => navigate('aisles')}
            className="inline-flex items-center gap-2 font-label text-label-lg text-light-primary hover:underline whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary rounded-sm"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to aisles</span>
          </button>

          <button
            type="button"
            onClick={() => navigate('home')}
            className="flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary rounded-sm"
          >
            <span className="w-8 h-8 rounded-[6px] bg-light-primary text-light-on-primary inline-flex items-center justify-center">
              <Sailboat className="w-4 h-4" aria-hidden="true" />
            </span>
            <span className="font-headline text-title-lg text-light-on-surface whitespace-nowrap">
              Sai Pranav Reddy
            </span>
          </button>

          <div className="inline-flex items-center gap-1.5 font-label text-label-md text-light-on-surface-variant whitespace-nowrap shrink-0">
            <Lock className="w-4 h-4 text-success" aria-hidden="true" />
            <span className="hidden sm:inline">Cold-chain checkout</span>
          </div>
        </div>
      </header>
    );
  }

  const handleSearchChange = (value: string) => {
    setSearchQuery(value);
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (route !== 'aisles') {
      navigate('aisles');
    }
  };

  const isHomeActive = route === 'home';
  const isAislesActive = route === 'aisles' || route === 'product';

  return (
    <header className="sticky top-0 z-30 bg-light-surface-container-lowest border-b border-light-outline-variant">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between gap-4 lg:gap-6">
        {/* Brand & Delivery Slot */}
        <div className="flex items-center gap-4 lg:gap-6 shrink-0">
          <button
            type="button"
            onClick={() => navigate('home')}
            className="flex items-center gap-2.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary rounded-sm cursor-pointer shrink-0"
          >
            <span className="w-9 h-9 rounded-md bg-light-primary text-light-on-primary inline-flex items-center justify-center">
              <Sailboat className="w-5 h-5" aria-hidden="true" />
            </span>
            <span className="font-headline text-title-md sm:text-title-lg lg:text-[22px] text-light-on-surface whitespace-nowrap">
              Sai Pranav Reddy
            </span>
          </button>

          <button
            type="button"
            onClick={() => navigate('checkout')}
            className="hidden xl:inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-light-surface-container-low hover:bg-light-surface-container transition-colors duration-150 cursor-pointer shrink-0"
          >
            <Truck className="w-4 h-4 text-light-primary" aria-hidden="true" />
            <span className="font-label text-label-md text-light-on-surface whitespace-nowrap">
              {selectedSlot.shortLabel}
            </span>
          </button>
        </div>

        {/* Search Field */}
        <form onSubmit={handleSearchSubmit} className="hidden md:block flex-1 max-w-md">
          <label className="block">
            <span className="sr-only">Search groceries and recipes</span>
            <div className="relative flex items-center">
              <Search
                className="w-4 h-4 text-light-on-surface-variant absolute left-3.5 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => {
                  handleSearchChange(e.target.value);
                  if (route !== 'aisles' && e.target.value.trim().length > 0) {
                    navigate('aisles');
                  }
                }}
                placeholder="Search sourdough, wild salmon, pesto..."
                className="w-full pl-10 pr-4 py-2 rounded-full bg-light-surface-container-low border border-transparent text-light-on-surface font-body text-body-md placeholder:text-light-on-surface-variant focus:bg-light-surface-container-lowest focus:border-light-primary focus:ring-2 focus:ring-light-primary/20 focus:outline-none transition-colors"
              />
            </div>
          </label>
        </form>

        {/* Nav + Cart CTA */}
        <div className="flex items-center gap-3 lg:gap-6 shrink-0">
          <nav aria-label="Primary" className="hidden md:flex items-center gap-5">
            <button
              type="button"
              onClick={() => navigate('home')}
              aria-current={isHomeActive ? 'page' : undefined}
              className={`font-label text-label-lg py-1 whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                isHomeActive
                  ? 'text-light-primary border-b-2 border-light-primary'
                  : 'text-light-on-surface-variant hover:text-light-on-surface border-b-2 border-transparent'
              }`}
            >
              Home
            </button>
            <button
              type="button"
              onClick={() => navigate('aisles')}
              aria-current={isAislesActive ? 'page' : undefined}
              className={`font-label text-label-lg py-1 whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                isAislesActive
                  ? 'text-light-primary border-b-2 border-light-primary'
                  : 'text-light-on-surface-variant hover:text-light-on-surface border-b-2 border-transparent'
              }`}
            >
              Aisles
            </button>
            <button
              type="button"
              onClick={() => navigate('home', { sectionId: 'recipes' })}
              className="font-label text-label-lg text-light-on-surface-variant hover:text-light-on-surface py-1 whitespace-nowrap shrink-0 cursor-pointer border-b-2 border-transparent transition-colors"
            >
              Recipes
            </button>
            <button
              type="button"
              onClick={() => navigate('home', { sectionId: 'restock' })}
              className="font-label text-label-lg text-light-on-surface-variant hover:text-light-on-surface py-1 whitespace-nowrap shrink-0 cursor-pointer border-b-2 border-transparent transition-colors"
            >
              Buy Again
            </button>
          </nav>

          <button
            type="button"
            onClick={() => navigate('checkout')}
            className="inline-flex items-center justify-center gap-2 px-3.5 sm:px-4 py-2 rounded-md bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
          >
            <ShoppingBasket className="w-4 h-4" aria-hidden="true" />
            <span className="tabular-nums">
              <span className="hidden sm:inline">Cart ({cartCount}) · </span>
              <span className="sm:hidden">{cartCount} · </span>
              ${cartSubtotal.toFixed(2)}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden w-10 h-10 rounded-md inline-flex items-center justify-center text-light-on-surface hover:bg-light-surface-container-low cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-light-outline-variant bg-light-surface-container-lowest px-4 py-4 flex flex-col gap-4">
          <form onSubmit={(e) => { handleSearchSubmit(e); setMobileMenuOpen(false); }}>
            <div className="relative flex items-center">
              <Search
                className="w-4 h-4 text-light-on-surface-variant absolute left-3.5 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search sourdough, wild salmon..."
                className="w-full pl-10 pr-4 py-2 rounded-full bg-light-surface-container-low border-0 text-light-on-surface font-body text-body-md placeholder:text-light-on-surface-variant focus:ring-2 focus:ring-light-primary focus:outline-none"
              />
            </div>
          </form>

          <nav className="flex flex-col gap-1">
            {[
              { label: 'Home', action: () => navigate('home') },
              { label: 'Aisles', action: () => navigate('aisles') },
              { label: 'Recipes', action: () => navigate('home', { sectionId: 'recipes' }) },
              { label: 'Buy Again', action: () => navigate('home', { sectionId: 'restock' }) },
            ].map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={() => {
                  item.action();
                  setMobileMenuOpen(false);
                }}
                className="text-left px-3 py-2.5 rounded-md font-label text-label-lg text-light-on-surface hover:bg-light-surface-container-low cursor-pointer"
              >
                {item.label}
              </button>
            ))}
          </nav>

          <button
            type="button"
            onClick={() => {
              navigate('checkout');
              setMobileMenuOpen(false);
            }}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-light-surface-container-low text-light-on-surface font-label text-label-md self-start cursor-pointer"
          >
            <Truck className="w-4 h-4 text-light-primary" aria-hidden="true" />
            <span>{selectedSlot.shortLabel}</span>
          </button>
        </div>
      )}
    </header>
  );
};

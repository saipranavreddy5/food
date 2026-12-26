import React from 'react';
import { useStore } from '../context/StoreContext';

export const Footer: React.FC = () => {
  const { navigate } = useStore();

  return (
    <footer className="bg-light-surface-container-low border-t border-light-outline-variant mt-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex flex-col sm:flex-row items-center gap-1.5 sm:gap-3 text-center sm:text-left">
          <span className="font-headline text-title-lg text-light-on-surface">
            Sai Pranav Reddy
          </span>
          <span className="font-body text-body-md text-light-on-surface-variant">
            Coastal Market &amp; Same-Day Kitchen Delivery
          </span>
        </div>

        <div className="flex items-center gap-6">
          <button
            type="button"
            onClick={() => navigate('aisles')}
            className="font-label text-label-md text-light-on-surface-variant hover:text-light-on-surface cursor-pointer whitespace-nowrap"
          >
            Aisles
          </button>
          <button
            type="button"
            onClick={() => navigate('product', { productId: 'honeycrisp-apples' })}
            className="font-label text-label-md text-light-on-surface-variant hover:text-light-on-surface cursor-pointer whitespace-nowrap"
          >
            Farm Standards
          </button>
          <button
            type="button"
            onClick={() => navigate('checkout')}
            className="font-label text-label-md text-light-on-surface-variant hover:text-light-on-surface cursor-pointer whitespace-nowrap"
          >
            Delivery Slots
          </button>
        </div>
      </div>
    </footer>
  );
};

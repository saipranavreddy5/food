import React from 'react';
import { Check } from 'lucide-react';
import { Product } from '../types';
import { useStore } from '../context/StoreContext';
import { SafeImage } from './SafeImage';

interface ProductCardProps {
  product: Product;
}

const badgeClassByTone: Record<Product['badgeTone'], string> = {
  success: 'bg-success-container text-on-success-container',
  secondary: 'bg-light-secondary-container text-light-on-secondary-container',
  tertiary: 'bg-light-tertiary-container text-light-on-tertiary-container',
};

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { navigate, addProduct, cart } = useStore();
  const inCartQty = cart
    .filter((item) => item.productId === product.id && !item.isBundle)
    .reduce((sum, item) => sum + item.quantity, 0);

  return (
    <article className="bg-light-surface-container-lowest rounded-lg p-4 shadow-sm hover:shadow-md transition-all duration-150 hover:-translate-y-0.5 flex flex-col justify-between gap-4 h-full">
      <div className="flex flex-col gap-3">
        <button
          type="button"
          onClick={() => navigate('product', { productId: product.id })}
          className="block w-full rounded-md overflow-hidden bg-light-surface-container-low aspect-square cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary group"
          aria-label={`View details for ${product.title}`}
        >
          <SafeImage
            src={product.image}
            alt={product.title}
            fallbackLabel={product.title}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
          />
        </button>

        <div className="flex items-center gap-2">
          <span
            className={`px-2.5 py-0.5 rounded-full font-label text-label-sm whitespace-nowrap ${
              badgeClassByTone[product.badgeTone]
            }`}
          >
            {product.badgeLabel}
          </span>
          <span className="font-body text-label-sm text-light-on-surface-variant truncate">
            {product.origin}
          </span>
        </div>

        <div>
          <button
            type="button"
            onClick={() => navigate('product', { productId: product.id })}
            className="text-left font-title text-title-md text-light-on-surface hover:text-light-primary transition-colors cursor-pointer"
          >
            {product.title}
          </button>
          <p className="font-body text-body-md text-light-on-surface-variant">
            {product.unitSize}
          </p>
        </div>
      </div>

      <div className="flex flex-col gap-3">
        <div className="flex items-baseline justify-between">
          <span className="font-mono text-mono-md text-light-on-surface tabular-nums">
            ${product.price.toFixed(2)}
          </span>
          <span className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums">
            {product.unitPriceLabel}
          </span>
        </div>

        <button
          type="button"
          onClick={() => addProduct(product, 1, 'once')}
          className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-md bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
        >
          {inCartQty > 0 ? (
            <>
              <Check className="w-4 h-4" aria-hidden="true" />
              <span className="tabular-nums">Add another ({inCartQty} in cart)</span>
            </>
          ) : (
            <span>Add to cart</span>
          )}
        </button>
      </div>
    </article>
  );
};

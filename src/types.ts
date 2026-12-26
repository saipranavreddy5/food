export type AisleCategory =
  | 'all'
  | 'produce'
  | 'seafood'
  | 'dairy'
  | 'bakery'
  | 'pantry'
  | 'meal-kits';

export type DietaryTag = 'organic' | 'local' | 'wild';

export type DeliveryWindowId = 'same-day' | 'tomorrow';

export type SortOption = 'featured' | 'price-asc' | 'unit-price';

export type RouteView = 'home' | 'aisles' | 'product' | 'checkout' | 'confirmation';

export interface NutritionRow {
  label: string;
  value: string;
  indented?: boolean;
  strong?: boolean;
}

export interface Product {
  id: string;
  title: string;
  shortTitle?: string;
  category: Exclude<AisleCategory, 'all'>;
  tags: DietaryTag[];
  badgeLabel: string;
  badgeTone: 'success' | 'secondary' | 'tertiary';
  secondaryBadge?: string;
  origin: string;
  farmLine: string;
  unitSize: string;
  shortUnit: string;
  price: number;
  unitPrice: number;
  unitPriceLabel: string;
  rating: number;
  reviewCount: number;
  image: string;
  description: string;
  servingSize: string;
  nutrition: NutritionRow[];
  sourcingTitle: string;
  sourcingDetail: string;
  storageTitle: string;
  storageDetail: string;
  sameDayEligible: boolean;
  restock?: boolean;
  harvestPick?: boolean;
}

export interface MealBundle {
  id: string;
  title: string;
  tag: string;
  tagTone: 'success' | 'tertiary';
  meta?: string;
  description: string;
  image: string;
  alt: string;
  bundlePrice: number;
  itemCount: number;
  productId: string;
  unitLabel: string;
  featuredHero?: boolean;
}

export interface AisleMeta {
  id: Exclude<AisleCategory, 'all'>;
  name: string;
  subtitle: string;
  icon: 'leaf' | 'fish' | 'egg' | 'croissant' | 'package' | 'utensils';
  tone: 'secondary' | 'tertiary';
}

export interface DeliverySlot {
  id: string;
  label: string;
  shortLabel: string;
  detail: string;
  fee: number;
  isFreeEligible: boolean;
}

export interface CartItem {
  id: string; // unique key: productId + mode
  productId: string;
  title: string;
  subtitle: string;
  image: string;
  unitPrice: number;
  quantity: number;
  cadence: 'once' | 'sub';
  isBundle?: boolean;
  bundleItemCount?: number;
}

export interface OrderRecord {
  orderNumber: string;
  placedAt: string;
  address: string;
  dropoffNote: string;
  slotLabel: string;
  items: CartItem[];
  subtotal: number;
  deliveryFee: number;
  tax: number;
  tip: number;
  total: number;
  allowSubstitutions: boolean;
}

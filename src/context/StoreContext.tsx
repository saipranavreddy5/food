import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import {
  AisleCategory,
  CartItem,
  DeliverySlot,
  MealBundle,
  OrderRecord,
  Product,
  RouteView,
} from '../types';
import { DELIVERY_SLOTS, INITIAL_CART_ITEMS, PRODUCTS, RESTOCK_ITEMS } from '../data/catalog';

const STORAGE_KEY = 'alder_salt_store_v1';

interface PersistedState {
  cart: CartItem[];
  selectedSlotId: string;
  tip: number;
  address: string;
  dropoffNote: string;
  allowSubstitutions: boolean;
  lastOrder: OrderRecord | null;
}

interface ToastMessage {
  id: number;
  text: string;
  actionLabel?: string;
  onAction?: () => void;
}

interface StoreContextValue {
  route: RouteView;
  selectedProductId: string;
  activeAisle: AisleCategory;
  searchQuery: string;
  cart: CartItem[];
  cartCount: number;
  cartSubtotal: number;
  selectedSlot: DeliverySlot;
  deliveryFee: number;
  tax: number;
  tip: number;
  orderTotal: number;
  address: string;
  dropoffNote: string;
  allowSubstitutions: boolean;
  lastOrder: OrderRecord | null;
  toast: ToastMessage | null;
  navigate: (view: RouteView, options?: { productId?: string; aisle?: AisleCategory; sectionId?: string }) => void;
  setActiveAisle: (aisle: AisleCategory) => void;
  setSearchQuery: (q: string) => void;
  addProduct: (product: Product, quantity?: number, cadence?: 'once' | 'sub', customPrice?: number, customSubtitle?: string) => void;
  addBundle: (bundle: MealBundle) => void;
  reorderAllRestock: () => void;
  updateItemQty: (itemId: string, delta: number) => void;
  removeItem: (itemId: string) => void;
  setSelectedSlotId: (slotId: string) => void;
  setTip: (amount: number) => void;
  setAddress: (val: string) => void;
  setDropoffNote: (val: string) => void;
  setAllowSubstitutions: (val: boolean) => void;
  placeOrder: () => void;
  dismissToast: () => void;
}

const StoreContext = createContext<StoreContextValue | null>(null);

function loadPersisted(): PersistedState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<PersistedState>;
      return {
        cart: Array.isArray(parsed.cart) ? parsed.cart : INITIAL_CART_ITEMS,
        selectedSlotId: typeof parsed.selectedSlotId === 'string' ? parsed.selectedSlotId : DELIVERY_SLOTS[0].id,
        tip: typeof parsed.tip === 'number' ? parsed.tip : 5,
        address: typeof parsed.address === 'string' ? parsed.address : '742 Harbor View Ave, Apt 4B',
        dropoffNote: typeof parsed.dropoffNote === 'string' ? parsed.dropoffNote : 'Leave insulated tote by front porch',
        allowSubstitutions: typeof parsed.allowSubstitutions === 'boolean' ? parsed.allowSubstitutions : true,
        lastOrder: parsed.lastOrder ?? null,
      };
    }
  } catch {
    // Ignore storage errors
  }
  return {
    cart: INITIAL_CART_ITEMS,
    selectedSlotId: DELIVERY_SLOTS[0].id,
    tip: 5,
    address: '742 Harbor View Ave, Apt 4B',
    dropoffNote: 'Leave insulated tote by front porch',
    allowSubstitutions: true,
    lastOrder: null,
  };
}

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const initial = useMemo(() => loadPersisted(), []);

  const [route, setRoute] = useState<RouteView>('home');
  const [selectedProductId, setSelectedProductId] = useState<string>('honeycrisp-apples');
  const [activeAisle, setActiveAisle] = useState<AisleCategory>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const [cart, setCart] = useState<CartItem[]>(initial.cart);
  const [selectedSlotId, setSelectedSlotId] = useState<string>(initial.selectedSlotId);
  const [tip, setTip] = useState<number>(initial.tip);
  const [address, setAddress] = useState<string>(initial.address);
  const [dropoffNote, setDropoffNote] = useState<string>(initial.dropoffNote);
  const [allowSubstitutions, setAllowSubstitutions] = useState<boolean>(initial.allowSubstitutions);
  const [lastOrder, setLastOrder] = useState<OrderRecord | null>(initial.lastOrder);
  const [toast, setToast] = useState<ToastMessage | null>(null);

  useEffect(() => {
    try {
      const payload: PersistedState = {
        cart,
        selectedSlotId,
        tip,
        address,
        dropoffNote,
        allowSubstitutions,
        lastOrder,
      };
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Ignore storage quota errors
    }
  }, [cart, selectedSlotId, tip, address, dropoffNote, allowSubstitutions, lastOrder]);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 3200);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const showToast = (text: string, actionLabel?: string, onAction?: () => void) => {
    setToast({ id: Date.now(), text, actionLabel, onAction });
  };

  const navigate: StoreContextValue['navigate'] = (view, options) => {
    if (options?.productId) setSelectedProductId(options.productId);
    if (options?.aisle) setActiveAisle(options.aisle);
    setRoute(view);

    if (options?.sectionId) {
      window.setTimeout(() => {
        const el = document.getElementById(options.sectionId!);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const addProduct: StoreContextValue['addProduct'] = (
    product,
    quantity = 1,
    cadence = 'once',
    customPrice,
    customSubtitle
  ) => {
    const unitPrice = customPrice ?? (cadence === 'sub' ? Number((product.price * 0.9).toFixed(2)) : product.price);
    const id = `${product.id}::${cadence}`;
    setCart((prev) => {
      const existing = prev.find((item) => item.id === id);
      if (existing) {
        return prev.map((item) =>
          item.id === id ? { ...item, quantity: item.quantity + quantity } : item
        );
      }
      return [
        ...prev,
        {
          id,
          productId: product.id,
          title: product.title,
          subtitle: customSubtitle ?? `${product.origin} · ${product.unitSize}${cadence === 'sub' ? ' · Every 2 wks' : ''}`,
          image: product.image,
          unitPrice,
          quantity,
          cadence,
        },
      ];
    });
    showToast(
      `Added ${quantity > 1 ? `${quantity}× ` : ''}${product.title}`,
      'View cart',
      () => navigate('checkout')
    );
  };

  const addBundle: StoreContextValue['addBundle'] = (bundle) => {
    const id = `${bundle.id}::bundle`;
    setCart((prev) => {
      const existing = prev.find((item) => item.id === id);
      if (existing) {
        return prev.map((item) =>
          item.id === id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [
        ...prev,
        {
          id,
          productId: bundle.productId,
          title: bundle.title,
          subtitle: `${bundle.unitLabel} (${bundle.itemCount} items)`,
          image: bundle.image,
          unitPrice: bundle.bundlePrice,
          quantity: 1,
          cadence: 'once',
          isBundle: true,
          bundleItemCount: bundle.itemCount,
        },
      ];
    });
    showToast(
      `Added ${bundle.title} (${bundle.itemCount} items)`,
      'View cart',
      () => navigate('checkout')
    );
  };

  const reorderAllRestock = () => {
    setCart((prev) => {
      const next = [...prev];
      RESTOCK_ITEMS.forEach((staple) => {
        const product = PRODUCTS.find((p) => p.id === staple.productId);
        if (!product) return;
        const id = `${product.id}::once`;
        const existingIndex = next.findIndex((item) => item.id === id);
        if (existingIndex >= 0) {
          next[existingIndex] = { ...next[existingIndex], quantity: next[existingIndex].quantity + 1 };
        } else {
          next.push({
            id,
            productId: product.id,
            title: product.title,
            subtitle: `${product.origin} · ${product.unitSize}`,
            image: product.image,
            unitPrice: staple.price,
            quantity: 1,
            cadence: 'once',
          });
        }
      });
      return next;
    });
    showToast('Added all 4 weekly restock staples', 'View cart', () => navigate('checkout'));
  };

  const updateItemQty = (itemId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) => (item.id === itemId ? { ...item, quantity: item.quantity + delta } : item))
        .filter((item) => item.quantity > 0)
    );
  };

  const removeItem = (itemId: string) => {
    setCart((prev) => prev.filter((item) => item.id !== itemId));
  };

  const cartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  const cartSubtotal = useMemo(
    () => Number(cart.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0).toFixed(2)),
    [cart]
  );

  const selectedSlot = useMemo(
    () => DELIVERY_SLOTS.find((s) => s.id === selectedSlotId) ?? DELIVERY_SLOTS[0],
    [selectedSlotId]
  );

  const deliveryFee = useMemo(() => {
    if (cart.length === 0) return 0;
    if (!selectedSlot.isFreeEligible) return selectedSlot.fee;
    return cartSubtotal >= 35 ? 0 : 4.95;
  }, [cart.length, cartSubtotal, selectedSlot]);

  const tax = useMemo(() => {
    if (cart.length === 0) return 0;
    return Number((cartSubtotal * 0.0319).toFixed(2));
  }, [cart.length, cartSubtotal]);

  const orderTotal = useMemo(() => {
    if (cart.length === 0) return 0;
    return Number((cartSubtotal + deliveryFee + tax + tip).toFixed(2));
  }, [cart.length, cartSubtotal, deliveryFee, tax, tip]);

  const placeOrder = () => {
    if (cart.length === 0) return;
    const orderNumber = `AS-${Math.floor(10000 + Math.random() * 89999)}`;
    const record: OrderRecord = {
      orderNumber,
      placedAt: new Date().toLocaleString('en-US', {
        month: 'short',
        day: 'numeric',
        hour: 'numeric',
        minute: '2-digit',
      }),
      address: address.trim() || '742 Harbor View Ave, Apt 4B',
      dropoffNote: dropoffNote.trim() || 'Leave insulated tote by front porch',
      slotLabel: selectedSlot.label,
      items: cart,
      subtotal: cartSubtotal,
      deliveryFee,
      tax,
      tip,
      total: orderTotal,
      allowSubstitutions,
    };
    setLastOrder(record);
    setCart([]);
    setRoute('confirmation');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <StoreContext.Provider
      value={{
        route,
        selectedProductId,
        activeAisle,
        searchQuery,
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
        toast,
        navigate,
        setActiveAisle,
        setSearchQuery,
        addProduct,
        addBundle,
        reorderAllRestock,
        updateItemQty,
        removeItem,
        setSelectedSlotId,
        setTip,
        setAddress,
        setDropoffNote,
        setAllowSubstitutions,
        placeOrder,
        dismissToast: () => setToast(null),
      }}
    >
      {children}
    </StoreContext.Provider>
  );
};

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used inside StoreProvider');
  return ctx;
}

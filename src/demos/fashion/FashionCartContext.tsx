import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { FASHION_BRAND } from './fashionData';

export interface CartItem {
  key: string;
  slug: string;
  size: string;
  colorId: string;
  quantity: number;
  unitPrice: number;
}

interface FashionCartContextValue {
  items: CartItem[];
  totalCount: number;
  subtotal: number;
  deliveryCharge: number;
  total: number;
  addItem: (item: Omit<CartItem, 'key'>) => void;
  updateQuantity: (key: string, quantity: number) => void;
  removeItem: (key: string) => void;
  clearCart: () => void;
}

const STORAGE_KEY = 'sutakothon-cart-v1';

const FashionCartContext = createContext<FashionCartContextValue | null>(null);

export function FashionCartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage failures
    }
  }, [items]);

  const addItem = (incoming: Omit<CartItem, 'key'>) => {
    const key = `${incoming.slug}__${incoming.size}__${incoming.colorId}`;
    setItems((prev) => {
      const existing = prev.find((item) => item.key === key);
      if (existing) {
        return prev.map((item) =>
          item.key === key
            ? { ...item, quantity: Math.min(20, item.quantity + incoming.quantity) }
            : item
        );
      }
      return [...prev, { ...incoming, key }];
    });
  };

  const updateQuantity = (key: string, quantity: number) => {
    if (quantity <= 0) {
      setItems((prev) => prev.filter((item) => item.key !== key));
      return;
    }
    setItems((prev) =>
      prev.map((item) =>
        item.key === key
          ? { ...item, quantity: Math.min(20, quantity) }
          : item
      )
    );
  };

  const removeItem = (key: string) => {
    setItems((prev) => prev.filter((item) => item.key !== key));
  };

  const clearCart = () => setItems([]);

  const { totalCount, subtotal, deliveryCharge, total } = useMemo(() => {
    const count = items.reduce((sum, item) => sum + item.quantity, 0);
    const sub = items.reduce(
      (sum, item) => sum + item.unitPrice * item.quantity,
      0
    );
    const delivery =
      sub === 0
        ? 0
        : sub >= FASHION_BRAND.freeDeliveryThreshold
          ? 0
          : FASHION_BRAND.deliveryInsideCity;
    return {
      totalCount: count,
      subtotal: sub,
      deliveryCharge: delivery,
      total: sub + delivery,
    };
  }, [items]);

  return (
    <FashionCartContext.Provider
      value={{
        items,
        totalCount,
        subtotal,
        deliveryCharge,
        total,
        addItem,
        updateQuantity,
        removeItem,
        clearCart,
      }}
    >
      {children}
    </FashionCartContext.Provider>
  );
}

export function useFashionCart() {
  const ctx = useContext(FashionCartContext);
  if (!ctx) {
    throw new Error('useFashionCart must be used inside FashionCartProvider');
  }
  return ctx;
}

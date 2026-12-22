import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

const STORAGE_KEY = 'chronos_cart_v1';

const CartContext = createContext(null);

const clampQuantity = (value) => {
  const numeric = Number(value);
  if (!Number.isFinite(numeric) || numeric < 1) {
    return 1;
  }
  return Math.floor(numeric);
};

const getCartItemKey = (id, variant) => `${id}::${variant || 'Standard'}`;

const normalizeCartItem = (rawItem) => {
  if (!rawItem || typeof rawItem !== 'object') return null;

  const id = typeof rawItem.id === 'string' && rawItem.id.trim() ? rawItem.id.trim() : null;
  const name = typeof rawItem.name === 'string' ? rawItem.name.trim() : '';
  const price = Number(rawItem.price);

  if (!id || !name || !Number.isFinite(price) || price < 0) {
    return null;
  }

  const variant =
    typeof rawItem.variant === 'string' && rawItem.variant.trim()
      ? rawItem.variant.trim()
      : Array.isArray(rawItem.variants) && rawItem.variants.length > 0
        ? typeof rawItem.variants[0] === 'string'
          ? rawItem.variants[0]
          : rawItem.variants[0]?.name || 'Standard'
        : 'Standard';

  return {
    id,
    name,
    brand: typeof rawItem.brand === 'string' ? rawItem.brand : 'CHRONOS Maison',
    price,
    image: typeof rawItem.image === 'string' ? rawItem.image : '',
    variant,
    cartItemKey: getCartItemKey(id, variant),
    quantity: clampQuantity(rawItem.quantity ?? 1),
  };
};

const loadCartFromStorage = () => {
  if (typeof window === 'undefined' || !window.localStorage) {
    return [];
  }

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.map(normalizeCartItem).filter(Boolean);
  } catch {
    return [];
  }
};

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState(loadCartFromStorage);
  const [isCartOpen, setIsCartOpen] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.localStorage) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(cartItems));
    } catch {
      // Ignore storage quota or private-browsing errors safely.
    }
  }, [cartItems]);

  const addToCart = useCallback((product, quantity = 1, variantOverride) => {
    if (!product || typeof product !== 'object') return;

    const normalized = normalizeCartItem({
      ...product,
      variant: variantOverride ?? product.variant,
      quantity: 1,
    });

    if (!normalized) return;

    const qtyToAdd = clampQuantity(quantity);

    setCartItems((prev) => {
      const existingIndex = prev.findIndex((item) => item.cartItemKey === normalized.cartItemKey);
      if (existingIndex === -1) {
        return [...prev, { ...normalized, quantity: qtyToAdd }];
      }

      return prev.map((item, idx) =>
        idx === existingIndex
          ? { ...item, quantity: clampQuantity(item.quantity + qtyToAdd) }
          : item
      );
    });
  }, []);

  const removeFromCart = useCallback((idOrKey, variant) => {
    if (!idOrKey) return;

    setCartItems((prev) =>
      prev.filter((item) => {
        if (variant !== undefined) {
          return item.cartItemKey !== getCartItemKey(idOrKey, variant);
        }
        return item.cartItemKey !== idOrKey && item.id !== idOrKey;
      })
    );
  }, []);

  const updateQuantity = useCallback((idOrKey, nextQuantity, variant) => {
    const safeQuantity = clampQuantity(nextQuantity);

    setCartItems((prev) =>
      prev.map((item) => {
        const matches =
          variant !== undefined
            ? item.cartItemKey === getCartItemKey(idOrKey, variant)
            : item.cartItemKey === idOrKey || item.id === idOrKey;

        return matches ? { ...item, quantity: safeQuantity } : item;
      })
    );
  }, []);

  const clearCart = useCallback(() => {
    setCartItems([]);
  }, []);

  const openCart = useCallback(() => setIsCartOpen(true), []);
  const closeCart = useCallback(() => setIsCartOpen(false), []);

  const cartTotal = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [cartItems]
  );

  const itemCount = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.quantity, 0),
    [cartItems]
  );

  const value = useMemo(
    () => ({
      cartItems,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
      cartTotal,
      itemCount,
      isCartOpen,
      setIsCartOpen,
      openCart,
      closeCart,
    }),
    [
      cartItems,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
      cartTotal,
      itemCount,
      isCartOpen,
      openCart,
      closeCart,
    ]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider.');
  }
  return context;
}

export default CartContext;

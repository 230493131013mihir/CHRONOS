import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

export const WISHLIST_STORAGE_KEY = 'chronos_wishlist_v1';

const WishlistContext = createContext(null);

const resolveWatchId = (watchOrId) => {
  if (typeof watchOrId === 'string') {
    const trimmed = watchOrId.trim();
    return trimmed || null;
  }
  if (watchOrId && typeof watchOrId === 'object' && typeof watchOrId.id === 'string') {
    const trimmed = watchOrId.id.trim();
    return trimmed || null;
  }
  return null;
};

const loadWishlistFromStorage = () => {
  if (typeof window === 'undefined' || !window.localStorage) {
    return [];
  }

  try {
    const raw = window.localStorage.getItem(WISHLIST_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    const validIds = parsed
      .filter((entry) => typeof entry === 'string' && entry.trim().length > 0)
      .map((entry) => entry.trim());
    return Array.from(new Set(validIds));
  } catch {
    return [];
  }
};

export function WishlistProvider({ children }) {
  const [wishlistItems, setWishlistItems] = useState(loadWishlistFromStorage);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.localStorage) return;
    try {
      window.localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(wishlistItems));
    } catch {
      // Ignore storage quota or private-browsing errors safely.
    }
  }, [wishlistItems]);

  const addToWishlist = useCallback((watchOrId) => {
    const id = resolveWatchId(watchOrId);
    if (!id) return;
    setWishlistItems((prev) => (prev.includes(id) ? prev : [...prev, id]));
  }, []);

  const removeFromWishlist = useCallback((watchOrId) => {
    const id = resolveWatchId(watchOrId);
    if (!id) return;
    setWishlistItems((prev) => prev.filter((item) => item !== id));
  }, []);

  const toggleWishlist = useCallback((watchOrId) => {
    const id = resolveWatchId(watchOrId);
    if (!id) return;
    setWishlistItems((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  }, []);

  const isWishlisted = useCallback(
    (watchOrId) => {
      const id = resolveWatchId(watchOrId);
      if (!id) return false;
      return wishlistItems.includes(id);
    },
    [wishlistItems]
  );

  const clearWishlist = useCallback(() => {
    setWishlistItems([]);
  }, []);

  const openWishlist = useCallback(() => setIsWishlistOpen(true), []);
  const closeWishlist = useCallback(() => setIsWishlistOpen(false), []);

  const wishlistCount = wishlistItems.length;

  const value = useMemo(
    () => ({
      wishlistItems,
      wishlistIds: wishlistItems,
      wishlistCount,
      addToWishlist,
      removeFromWishlist,
      toggleWishlist,
      isWishlisted,
      isInWishlist: isWishlisted,
      clearWishlist,
      isWishlistOpen,
      setIsWishlistOpen,
      openWishlist,
      closeWishlist,
    }),
    [
      wishlistItems,
      wishlistCount,
      addToWishlist,
      removeFromWishlist,
      toggleWishlist,
      isWishlisted,
      clearWishlist,
      isWishlistOpen,
      openWishlist,
      closeWishlist,
    ]
  );

  return <WishlistContext.Provider value={value}>{children}</WishlistContext.Provider>;
}

export function useWishlist() {
  const context = useContext(WishlistContext);
  if (!context) {
    throw new Error('useWishlist must be used within a WishlistProvider.');
  }
  return context;
}

export default WishlistContext;

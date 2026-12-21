import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

/**
 * Shared LocalStorage key so Roshni's Cart & Wishlist module can read/write
 * the same saved collection without creating a competing wishlist store.
 */
export const WISHLIST_STORAGE_KEY = 'chronos_wishlist';

const WishlistContext = createContext(null);

function loadStoredWishlist() {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(WISHLIST_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    // Ensure unique string IDs only
    return Array.from(new Set(parsed.filter((id) => typeof id === 'string')));
  } catch {
    return [];
  }
}

/**
 * WishlistProvider
 * Stores saved watch IDs in React state synced with LocalStorage.
 * Integration note: If the team introduces a combined StoreContext later,
 * replace this provider import at the app root while keeping `useWishlist()` intact.
 */
export function WishlistProvider({ children }) {
  const [wishlistIds, setWishlistIds] = useState(loadStoredWishlist);

  useEffect(() => {
    try {
      window.localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(wishlistIds));
    } catch {
      // Ignore storage quota or privacy-mode errors gracefully
    }
  }, [wishlistIds]);

  const addToWishlist = useCallback((watchId) => {
    if (!watchId) return;
    setWishlistIds((prev) => (prev.includes(watchId) ? prev : [...prev, watchId]));
  }, []);

  const removeFromWishlist = useCallback((watchId) => {
    if (!watchId) return;
    setWishlistIds((prev) => prev.filter((id) => id !== watchId));
  }, []);

  const toggleWishlist = useCallback((watchId) => {
    if (!watchId) return;
    setWishlistIds((prev) =>
      prev.includes(watchId) ? prev.filter((id) => id !== watchId) : [...prev, watchId]
    );
  }, []);

  const isInWishlist = useCallback(
    (watchId) => wishlistIds.includes(watchId),
    [wishlistIds]
  );

  const clearWishlist = useCallback(() => {
    setWishlistIds([]);
  }, []);

  const value = useMemo(
    () => ({
      wishlistIds,
      wishlistCount: wishlistIds.length,
      addToWishlist,
      removeFromWishlist,
      toggleWishlist,
      isInWishlist,
      clearWishlist,
    }),
    [
      wishlistIds,
      addToWishlist,
      removeFromWishlist,
      toggleWishlist,
      isInWishlist,
      clearWishlist,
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

import React, { createContext, useCallback, useEffect, useState } from 'react';
import { useAuth } from './AuthContext';
import {
  FREE_SHIPPING_THRESHOLD,
  getProductId,
  getProductTitle,
  normalizeImagePath,
  parsePrice,
  PROMO_CODES,
  STANDARD_SHIPPING_FEE,
  TAX_RATE,
} from '../utils/api';

// eslint-disable-next-line react-refresh/only-export-components
export const CartContext = createContext();

const safeReadArray = (key) => {
  try {
    const saved = localStorage.getItem(key);
    const parsed = saved ? JSON.parse(saved) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    localStorage.removeItem(key);
    return [];
  }
};

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState(() => safeReadArray('cartItems'));
  const [wishlistItems, setWishlistItems] = useState(() => safeReadArray('wishlistItems'));
  const [isCartOpen, setIsCartOpen] = useState(false);

  const { authFetch, isAuthenticated } = useAuth();

  useEffect(() => {
    localStorage.setItem('cartItems', JSON.stringify(cartItems));
  }, [cartItems]);

  useEffect(() => {
    localStorage.setItem('wishlistItems', JSON.stringify(wishlistItems));
  }, [wishlistItems]);

  const addToCart = useCallback((product, qty = 1) => {
    const amount = Math.max(1, Number(qty) || 1);
    const itemId = getProductId(product);
    const normalizedItem = {
      ...product,
      id: itemId,
      title: getProductTitle(product),
      price: parsePrice(product.discountPrice > 0 ? product.discountPrice : product.price),
      image: normalizeImagePath(product.image),
    };

    setCartItems((prevItems) => {
      const existingIndex = prevItems.findIndex((item) => getProductId(item) === itemId);
      if (existingIndex !== -1) {
        return prevItems.map((item, idx) =>
          idx === existingIndex
            ? { ...item, quantity: Math.min(20, item.quantity + amount) }
            : item
        );
      }
      return [...prevItems, { ...normalizedItem, quantity: Math.min(20, amount) }];
    });
  }, []);

  const removeFromCart = useCallback((id) => {
    const targetId = String(id);
    setCartItems((prevItems) => prevItems.filter((item) => getProductId(item) !== targetId));
  }, []);

  const updateQuantity = useCallback((id, change) => {
    const targetId = String(id);
    setCartItems((prevItems) =>
      prevItems.map((item) =>
        getProductId(item) === targetId
          ? { ...item, quantity: Math.min(20, Math.max(item.quantity + change, 1)) }
          : item
      )
    );
  }, []);

  const getTotalPrice = useCallback(() => {
    return cartItems.reduce((total, item) => total + parsePrice(item.price) * item.quantity, 0);
  }, [cartItems]);

  const getCartCount = useCallback(() => {
    return cartItems.reduce((count, item) => count + item.quantity, 0);
  }, [cartItems]);

  const calculateOrderTotals = useCallback(
    (promoCode = '') => {
      const subtotal = getTotalPrice();
      const promoKey = String(promoCode || '').trim().toUpperCase();
      const promo = PROMO_CODES[promoKey];
      const discount = promo ? Math.round((subtotal * promo.percent) / 100) : 0;
      const taxableAmount = Math.max(0, subtotal - discount);
      const shipping =
        cartItems.length === 0 ? 0 : taxableAmount >= FREE_SHIPPING_THRESHOLD ? 0 : STANDARD_SHIPPING_FEE;
      const tax = Number((taxableAmount * TAX_RATE).toFixed(2));
      const total = Number((taxableAmount + shipping + tax).toFixed(2));
      return {
        subtotal,
        discount,
        promoCode: promo ? promoKey : '',
        promoLabel: promo ? promo.label : '',
        shipping,
        tax,
        total,
      };
    },
    [cartItems.length, getTotalPrice]
  );

  const clearCart = useCallback(() => setCartItems([]), []);

  const toggleWishlist = useCallback((product) => {
    const itemId = getProductId(product);
    let added = false;
    setWishlistItems((prev) => {
      const exists = prev.some((item) => getProductId(item) === itemId);
      if (exists) {
        added = false;
        return prev.filter((item) => getProductId(item) !== itemId);
      }
      added = true;
      return [
        ...prev,
        {
          ...product,
          id: itemId,
          title: getProductTitle(product),
          price: parsePrice(product.discountPrice > 0 ? product.discountPrice : product.price),
          image: normalizeImagePath(product.image),
        },
      ];
    });
    return added;
  }, []);

  const removeFromWishlist = useCallback((id) => {
    const targetId = String(id);
    setWishlistItems((prev) => prev.filter((item) => getProductId(item) !== targetId));
  }, []);

  const isWishlisted = useCallback(
    (product) => {
      const itemId = getProductId(product);
      return wishlistItems.some((item) => getProductId(item) === itemId);
    },
    [wishlistItems]
  );

  const openCart = useCallback(() => setIsCartOpen(true), []);
  const closeCart = useCallback(() => setIsCartOpen(false), []);

  const buyNow = async (checkoutData = {}) => {
    if (!isAuthenticated) {
      throw new Error('Please login before placing an order.');
    }

    if (cartItems.length === 0) {
      throw new Error('Your cart is empty.');
    }

    const totals = calculateOrderTotals(checkoutData.promoCode || '');

    const payload = {
      items: cartItems.map((item) => ({
        productId: getProductId(item),
        name: getProductTitle(item),
        title: getProductTitle(item),
        image: normalizeImagePath(item.image),
        quantity: item.quantity,
        price: parsePrice(item.price),
      })),
      subtotal: totals.subtotal,
      shipping: totals.shipping,
      tax: totals.tax,
      discount: totals.discount,
      promoCode: totals.promoCode,
      totalAmount: totals.total,
      customerName: checkoutData.customerName || '',
      email: checkoutData.email || '',
      phone: checkoutData.phone || '',
      address: checkoutData.address || '',
      paymentMethod: checkoutData.paymentMethod || 'cod',
    };

    const response = await authFetch('/api/orders', {
      method: 'POST',
      body: JSON.stringify(payload),
    });

    const data = await response.json();
    if (!response.ok) {
      throw new Error(data.message || 'Failed to place order');
    }

    if (checkoutData.paymentMethod !== 'razorpay') {
      clearCart();
    }

    return data.order;
  };

  const createRazorpayOrder = async (orderId, amount) => {
    const response = await authFetch('/api/payments/order', {
      method: 'POST',
      body: JSON.stringify({ amount, receipt: orderId }),
    });

    const data = await response.json();
    if (!response.ok) {
      throw new Error(data.message || 'Failed to create Razorpay order');
    }
    return data.order;
  };

  const verifyRazorpayPayment = async ({
    orderId,
    razorpay_order_id,
    razorpay_payment_id,
    razorpay_signature,
  }) => {
    const response = await authFetch('/api/payments/verify', {
      method: 'POST',
      body: JSON.stringify({
        orderId,
        razorpay_order_id,
        razorpay_payment_id,
        razorpay_signature,
      }),
    });

    const data = await response.json();
    if (!response.ok) {
      throw new Error(data.message || 'Failed to verify Razorpay payment');
    }

    clearCart();
    return data.order;
  };

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        removeFromCart,
        updateQuantity,
        getTotalPrice,
        getCartCount,
        calculateOrderTotals,
        buyNow,
        clearCart,
        createRazorpayOrder,
        verifyRazorpayPayment,
        wishlistItems,
        toggleWishlist,
        removeFromWishlist,
        isWishlisted,
        isCartOpen,
        openCart,
        closeCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

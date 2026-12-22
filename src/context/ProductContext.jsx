import React, { createContext, useContext, useEffect, useState } from 'react';
import fallbackProducts from '../assets/products';
import { apiUrl, normalizeImagePath } from '../utils/api';

const ProductContext = createContext();

const normalizeProduct = (item) => ({
  ...item,
  title: item.title || item.name || 'Luxury Handbag',
  name: item.name || item.title || 'Luxury Handbag',
  image: normalizeImagePath(item.image),
});

export const ProductProvider = ({ children }) => {
  const [products, setProducts] = useState(() => fallbackProducts.map(normalizeProduct));
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [usingFallback, setUsingFallback] = useState(false);

  useEffect(() => {
    let cancelled = false;

    const fetchProducts = async () => {
      try {
        const response = await fetch(apiUrl('/api/products'));
        const result = await response.json();
        if (!response.ok) throw new Error(result.message || 'Unable to load products');
        if (!cancelled && Array.isArray(result.products) && result.products.length > 0) {
          setProducts(result.products.map(normalizeProduct));
          setUsingFallback(false);
          setError('');
        } else if (!cancelled) {
          setUsingFallback(true);
        }
      } catch (fetchError) {
        if (!cancelled) {
          console.warn('Backend unavailable, using local catalog:', fetchError.message);
          setProducts(fallbackProducts.map(normalizeProduct));
          setUsingFallback(true);
          setError('');
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    fetchProducts();
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <ProductContext.Provider value={{ products, loading, error, usingFallback }}>
      {children}
    </ProductContext.Provider>
  );
};

// eslint-disable-next-line react-refresh/only-export-components
export const useProducts = () => useContext(ProductContext);

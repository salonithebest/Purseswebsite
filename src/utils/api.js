export const API_BASE_URL = (import.meta.env.VITE_API_URL || 'http://localhost:5000').replace(/\/$/, '');

export const apiUrl = (path) => {
  const normalized = path.startsWith('/') ? path : `/${path}`;
  return `${API_BASE_URL}${normalized}`;
};

export const FALLBACK_IMAGE = '/images/new1.jpeg';

export const parsePrice = (price) => {
  if (typeof price === 'number' && !Number.isNaN(price)) return price;
  return parseFloat(String(price || 0).replace(/[^0-9.]/g, '')) || 0;
};

export const formatINR = (value) => {
  const num = parsePrice(value);
  return `₹${num.toLocaleString('en-IN', { maximumFractionDigits: 0 })}`;
};

export const getProductId = (item) => String(item?.id ?? item?._id ?? item?.title ?? item?.name ?? '');

export const getProductTitle = (item) => item?.title || item?.name || 'Luxury Handbag';

export const normalizeImagePath = (src) => {
  if (!src) return FALLBACK_IMAGE;
  return src.replace(/^\/public\//, '/');
};

export const PROMO_CODES = {
  LUXURY10: { percent: 10, label: '10% off your order' },
  WELCOME15: { percent: 15, label: '15% welcome discount' },
};

export const FREE_SHIPPING_THRESHOLD = 5000;
export const STANDARD_SHIPPING_FEE = 100;
export const TAX_RATE = 0.05;

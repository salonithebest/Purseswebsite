import React from 'react';
import { useNavigate } from 'react-router-dom';
import { FaHeart, FaRegHeart, FaShoppingBag, FaStar } from 'react-icons/fa';
import { toast } from 'react-toastify';
import { useCart } from '../context/useCartHook';
import {
  FALLBACK_IMAGE,
  formatINR,
  getProductId,
  getProductTitle,
  normalizeImagePath,
  parsePrice,
} from '../utils/api';

const ProductCard = ({ product, badgeText, containImage = false }) => {
  const navigate = useNavigate();
  const { addToCart, toggleWishlist, isWishlisted } = useCart();

  const productId = getProductId(product);
  const title = getProductTitle(product);
  const imgSrc = normalizeImagePath(product.image);
  const wishlisted = isWishlisted(product);

  const regularPrice = parsePrice(product.price);
  const discountPrice = parsePrice(product.discountPrice);
  const hasDiscount = discountPrice > 0 && discountPrice < regularPrice;
  const displayPrice = hasDiscount ? discountPrice : regularPrice;
  const discountPercent = hasDiscount ? Math.round(((regularPrice - discountPrice) / regularPrice) * 100) : 0;

  const handleNavigate = () => {
    navigate(`/product/${encodeURIComponent(productId)}`, { state: { product: { ...product, image: imgSrc, title } } });
  };

  const handleWishlist = (e) => {
    e.stopPropagation();
    const added = toggleWishlist(product);
    toast.info(added ? 'Saved to wishlist' : 'Removed from wishlist');
  };

  const handleAddToCart = (e) => {
    e.stopPropagation();
    addToCart(product, 1);
    toast.success(`${title} added to bag`);
  };

  return (
    <article className="ll-product-card" onClick={handleNavigate} role="button" tabIndex={0}
      onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') handleNavigate(); }}>
      <div className={`ll-product-img-box ${containImage ? 'contain-img' : ''}`}>
        {(badgeText || hasDiscount) && (
          <span className={`ll-card-badge ${badgeText ? '' : 'gold'}`}>
            {badgeText || `-${discountPercent}%`}
          </span>
        )}
        <button
          type="button"
          className={`ll-wishlist-btn ${wishlisted ? 'active' : ''}`}
          onClick={handleWishlist}
          aria-label={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
        >
          {wishlisted ? <FaHeart size={15} /> : <FaRegHeart size={15} />}
        </button>
        <img
          src={imgSrc}
          alt={title}
          loading="lazy"
          onError={(e) => {
            e.currentTarget.onerror = null;
            e.currentTarget.src = FALLBACK_IMAGE;
          }}
        />
      </div>

      <div className="ll-product-body">
        {product.brand && <div className="ll-product-brand">{product.brand}</div>}
        <h3 className="ll-product-title">{title}</h3>

        {product.rating > 0 && (
          <div className="d-flex align-items-center gap-1 mb-2" style={{ fontSize: '0.8rem', color: '#66706b' }}>
            <FaStar color="#c69c4d" size={12} />
            <span className="fw-semibold text-dark">{Number(product.rating).toFixed(1)}</span>
            {product.reviews ? <span>({product.reviews})</span> : null}
          </div>
        )}

        <div className="ll-price-row">
          <span className="ll-price-current">{formatINR(displayPrice)}</span>
          {hasDiscount && <span className="ll-price-original">{formatINR(regularPrice)}</span>}
        </div>

        <button type="button" className="ll-quick-add" onClick={handleAddToCart}>
          <FaShoppingBag size={13} /> Add to Bag
        </button>
      </div>
    </article>
  );
};

export default ProductCard;

import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { FaHeart, FaShoppingBag, FaTrash } from 'react-icons/fa';
import { toast } from 'react-toastify';
import { useCart } from '../context/useCartHook';
import {
  FALLBACK_IMAGE,
  formatINR,
  getProductId,
  getProductTitle,
  normalizeImagePath,
} from '../utils/api';

const Wishlist = () => {
  const { wishlistItems, removeFromWishlist, addToCart } = useCart();

  const handleMoveToBag = (item) => {
    addToCart(item, 1);
    removeFromWishlist(getProductId(item));
    toast.success(`${getProductTitle(item)} moved to your bag`);
  };

  return (
    <section className="py-4 py-md-5">
      <Container>
        <div className="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-2">
          <div>
            <h1 className="section-heading mb-1">My Wishlist</h1>
            <p className="text-muted small mb-0">
              {wishlistItems.length} saved {wishlistItems.length === 1 ? 'piece' : 'pieces'}
            </p>
          </div>
          {wishlistItems.length > 0 && (
            <Link to="/search" className="btn-luxury-outline text-decoration-none">
              Continue Exploring
            </Link>
          )}
        </div>

        {wishlistItems.length === 0 ? (
          <div className="bg-white border rounded-4 p-5 text-center shadow-sm">
            <FaHeart size={42} color="var(--brand-gold)" className="mb-3" />
            <h2 className="fw-bold mb-2">Your wishlist is empty</h2>
            <p className="text-muted mb-4">Tap the heart icon on any handbag to save it for later.</p>
            <Link to="/search" className="btn-luxury text-decoration-none">
              Discover Handbags
            </Link>
          </div>
        ) : (
          <Row className="g-3 g-md-4">
            {wishlistItems.map((item) => {
              const itemId = getProductId(item);
              const title = getProductTitle(item);
              return (
                <Col key={itemId} xs={12} sm={6} lg={3}>
                  <article className="ll-product-card">
                    <div className="ll-product-img-box">
                      <button
                        type="button"
                        className="ll-wishlist-btn active"
                        aria-label="Remove from wishlist"
                        onClick={() => {
                          removeFromWishlist(itemId);
                          toast.info('Removed from wishlist');
                        }}
                      >
                        <FaTrash size={13} />
                      </button>
                      <Link to={`/product/${encodeURIComponent(itemId)}`} state={{ product: item }}>
                        <img
                          src={normalizeImagePath(item.image)}
                          alt={title}
                          onError={(e) => {
                            e.currentTarget.onerror = null;
                            e.currentTarget.src = FALLBACK_IMAGE;
                          }}
                        />
                      </Link>
                    </div>
                    <div className="ll-product-body">
                      {item.brand && <div className="ll-product-brand">{item.brand}</div>}
                      <h3 className="ll-product-title">{title}</h3>
                      <div className="ll-price-row">
                        <span className="ll-price-current">{formatINR(item.price)}</span>
                      </div>
                      <button
                        type="button"
                        className="ll-quick-add"
                        onClick={() => handleMoveToBag(item)}
                      >
                        <FaShoppingBag size={13} /> Move to Bag
                      </button>
                    </div>
                  </article>
                </Col>
              );
            })}
          </Row>
        )}
      </Container>
    </section>
  );
};

export default Wishlist;

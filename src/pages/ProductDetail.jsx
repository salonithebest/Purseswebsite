import React, { useEffect, useMemo, useState } from 'react';
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom';
import { Container, Row, Col, Tabs, Tab, Spinner } from 'react-bootstrap';
import {
  FaArrowLeft,
  FaHeart,
  FaRegHeart,
  FaMinus,
  FaPlus,
  FaShieldAlt,
  FaShoppingBag,
  FaStar,
  FaTruck,
  FaUndo,
} from 'react-icons/fa';
import { toast } from 'react-toastify';
import { useCart } from '../context/useCartHook';
import { useProducts } from '../context/ProductContext';
import ProductCard from '../components/ProductCard';
import {
  apiUrl,
  FALLBACK_IMAGE,
  formatINR,
  getProductId,
  getProductTitle,
  normalizeImagePath,
  parsePrice,
} from '../utils/api';

const ProductDetail = () => {
  const { state } = useLocation();
  const { id } = useParams();
  const navigate = useNavigate();
  const { products } = useProducts();
  const { addToCart, toggleWishlist, isWishlisted, openCart } = useCart();

  const initialProduct = state?.product || null;
  const [product, setProduct] = useState(initialProduct);
  const [loading, setLoading] = useState(!initialProduct);
  const [error, setError] = useState('');
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    setQuantity(1);
    if (state?.product) {
      setProduct({
        ...state.product,
        title: getProductTitle(state.product),
        image: normalizeImagePath(state.product.image),
      });
      setLoading(false);
      setError('');
      return;
    }

    const match = products.find((p) => getProductId(p) === String(id));
    if (match) {
      setProduct(match);
      setLoading(false);
      setError('');
      return;
    }

    let cancelled = false;
    const fetchProduct = async () => {
      setLoading(true);
      setError('');
      try {
        const res = await fetch(apiUrl(`/api/products/${encodeURIComponent(id)}`));
        const data = await res.json();
        if (!res.ok) throw new Error(data.message || 'Product not found');
        if (!cancelled) {
          setProduct({
            ...data.product,
            title: getProductTitle(data.product),
            image: normalizeImagePath(data.product.image),
          });
        }
      } catch (err) {
        if (!cancelled) setError(err.message || 'Product not found');
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    fetchProduct();
    return () => {
      cancelled = true;
    };
  }, [id, state, products]);

  const relatedProducts = useMemo(() => {
    if (!product) return [];
    const currentId = getProductId(product);
    return products
      .filter((p) => getProductId(p) !== currentId)
      .sort((a, b) => {
        const aSame = a.category === product.category ? 1 : 0;
        const bSame = b.category === product.category ? 1 : 0;
        return bSame - aSame;
      })
      .slice(0, 4);
  }, [product, products]);

  if (loading) {
    return (
      <Container className="py-5 text-center">
        <Spinner animation="border" variant="success" />
        <p className="text-muted mt-3">Loading handbag details...</p>
      </Container>
    );
  }

  if (error || !product) {
    return (
      <Container className="py-5 text-center">
        <h2 className="fw-bold mb-2">Product not found</h2>
        <p className="text-muted mb-4">{error || 'This piece may no longer be available.'}</p>
        <Link to="/search" className="btn-luxury text-decoration-none">
          Browse All Handbags
        </Link>
      </Container>
    );
  }

  const title = getProductTitle(product);
  const imgSrc = normalizeImagePath(product.image);
  const regularPrice = parsePrice(product.price);
  const discountPrice = parsePrice(product.discountPrice);
  const hasDiscount = discountPrice > 0 && discountPrice < regularPrice;
  const displayPrice = hasDiscount ? discountPrice : regularPrice;
  const savings = hasDiscount ? regularPrice - discountPrice : 0;
  const wishlisted = isWishlisted(product);

  const handleAddToCart = () => {
    addToCart(product, quantity);
    toast.success(`${quantity} × ${title} added to bag`);
  };

  const handleBuyNow = () => {
    addToCart(product, quantity);
    navigate('/cart');
  };

  const handleWishlist = () => {
    const added = toggleWishlist(product);
    toast.info(added ? 'Saved to wishlist' : 'Removed from wishlist');
  };

  return (
    <section className="py-4 py-md-5">
      <Container>
        <div className="d-flex align-items-center justify-content-between mb-4 flex-wrap gap-2">
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="border-0 bg-transparent d-inline-flex align-items-center gap-2 fw-semibold"
            style={{ color: 'var(--brand-primary)', cursor: 'pointer', padding: 0 }}
          >
            <FaArrowLeft size={14} /> Back
          </button>
          <div className="small text-muted">
            <Link to="/" className="text-decoration-none text-muted">Home</Link>
            {' / '}
            <Link to="/search" className="text-decoration-none text-muted">Shop</Link>
            {' / '}
            <span className="text-dark">{title}</span>
          </div>
        </div>

        <div className="bg-white border rounded-4 p-3 p-md-4 p-lg-5 shadow-sm mb-5">
          <Row className="g-4 g-lg-5 align-items-start">
            <Col lg={6}>
              <div
                className="rounded-4 overflow-hidden position-relative"
                style={{ backgroundColor: '#f4f1ea', aspectRatio: '4 / 5', maxHeight: 560, width: '100%' }}
              >
                {hasDiscount && (
                  <span className="ll-card-badge gold" style={{ fontSize: '0.78rem' }}>
                    Save {formatINR(savings)}
                  </span>
                )}
                <img
                  src={imgSrc}
                  alt={title}
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src = FALLBACK_IMAGE;
                  }}
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
              </div>
            </Col>

            <Col lg={6}>
              {product.brand && (
                <div
                  className="text-uppercase fw-bold mb-2"
                  style={{ fontSize: '0.78rem', letterSpacing: '1.6px', color: 'var(--brand-gold)' }}
                >
                  {product.brand}
                </div>
              )}
              <h1 className="fw-bold mb-2" style={{ fontSize: 'clamp(1.65rem, 3vw, 2.3rem)' }}>
                {title}
              </h1>

              {product.rating > 0 && (
                <div className="d-flex align-items-center gap-2 mb-3">
                  <div className="d-flex gap-1">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <FaStar
                        key={i}
                        size={14}
                        color={i < Math.round(product.rating) ? '#c69c4d' : '#dcdcdc'}
                      />
                    ))}
                  </div>
                  <span className="small fw-semibold">{Number(product.rating).toFixed(1)}</span>
                  {product.reviews ? <span className="small text-muted">({product.reviews} reviews)</span> : null}
                </div>
              )}

              <div className="d-flex align-items-baseline gap-3 mb-3 flex-wrap">
                <span className="fw-bold" style={{ fontSize: '1.85rem', color: 'var(--brand-primary)' }}>
                  {formatINR(displayPrice)}
                </span>
                {hasDiscount && (
                  <span className="text-muted text-decoration-line-through" style={{ fontSize: '1.15rem' }}>
                    {formatINR(regularPrice)}
                  </span>
                )}
                <span className="status-pill confirmed">
                  {product.stock === 0 ? 'Out of stock' : 'In Stock'}
                </span>
              </div>

              <p className="text-muted mb-4" style={{ lineHeight: 1.7 }}>
                {product.description ||
                  'Meticulously crafted luxury handbag featuring supple materials, refined hardware, and spacious interior organization designed for effortless day-to-evening versatility.'}
              </p>

              <div className="d-flex flex-wrap gap-3 mb-4 small">
                {product.category && (
                  <div className="px-3 py-2 rounded-3" style={{ background: '#f5f2ea' }}>
                    <span className="text-muted">Category:</span> <strong>{product.category}</strong>
                  </div>
                )}
                {product.color && (
                  <div className="px-3 py-2 rounded-3" style={{ background: '#f5f2ea' }}>
                    <span className="text-muted">Color:</span> <strong>{product.color}</strong>
                  </div>
                )}
              </div>

              <div className="d-flex align-items-center gap-3 mb-4 flex-wrap">
                <span className="small fw-semibold">Quantity:</span>
                <div
                  className="d-inline-flex align-items-center gap-3 px-3 py-2"
                  style={{ background: '#f5f2ea', borderRadius: 999 }}
                >
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    aria-label="Decrease quantity"
                    className="border-0 bg-transparent d-flex align-items-center"
                  >
                    <FaMinus size={11} />
                  </button>
                  <span className="fw-bold" style={{ minWidth: 20, textAlign: 'center' }}>
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.min(10, q + 1))}
                    aria-label="Increase quantity"
                    className="border-0 bg-transparent d-flex align-items-center"
                  >
                    <FaPlus size={11} />
                  </button>
                </div>
              </div>

              <div className="d-flex flex-wrap gap-2 mb-4">
                <button
                  type="button"
                  className="btn-luxury flex-grow-1"
                  onClick={handleAddToCart}
                >
                  <FaShoppingBag size={14} /> Add to Bag
                </button>
                <button
                  type="button"
                  className="btn-gold flex-grow-1"
                  onClick={handleBuyNow}
                >
                  Buy Now
                </button>
                <button
                  type="button"
                  onClick={handleWishlist}
                  aria-label={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
                  className="btn-luxury-outline px-3"
                  style={{
                    borderColor: wishlisted ? 'var(--brand-danger)' : 'var(--brand-border)',
                    color: wishlisted ? 'var(--brand-danger)' : 'var(--brand-charcoal)',
                  }}
                >
                  {wishlisted ? <FaHeart size={16} /> : <FaRegHeart size={16} />}
                </button>
              </div>

              <div className="pt-3 border-top d-grid gap-2 small text-muted">
                <div className="d-flex align-items-center gap-2">
                  <FaTruck color="var(--brand-primary)" /> Free express delivery on orders above ₹5,000
                </div>
                <div className="d-flex align-items-center gap-2">
                  <FaUndo color="var(--brand-primary)" /> 14-day complimentary returns &amp; exchanges
                </div>
                <div className="d-flex align-items-center gap-2">
                  <FaShieldAlt color="var(--brand-primary)" /> Authentic quality guarantee &amp; protective dust bag
                </div>
              </div>

              <button
                type="button"
                onClick={openCart}
                className="border-0 bg-transparent text-decoration-underline small mt-3 p-0"
                style={{ color: 'var(--brand-primary)' }}
              >
                View quick bag drawer
              </button>
            </Col>
          </Row>

          <div className="mt-5 pt-3 border-top">
            <Tabs defaultActiveKey="details" className="mb-3">
              <Tab eventKey="details" title="Details & Materials">
                <p className="text-muted small mb-0" style={{ lineHeight: 1.8 }}>
                  Thoughtfully proportioned to hold your phone, wallet, cosmetics pouch, and daily essentials. Finished with polished gold-tone hardware, reinforced stitching, and a soft suede-textured lining with an interior zip pocket.
                </p>
              </Tab>
              <Tab eventKey="care" title="Care Guide">
                <p className="text-muted small mb-0" style={{ lineHeight: 1.8 }}>
                  Store your handbag upright inside the complimentary cotton dust bag away from direct sunlight and humidity. Wipe gently with a soft, dry microfiber cloth after use and avoid overfilling to preserve its structured silhouette.
                </p>
              </Tab>
              <Tab eventKey="shipping" title="Shipping & Returns">
                <p className="text-muted small mb-0" style={{ lineHeight: 1.8 }}>
                  Orders dispatch within 24–48 business hours and arrive in 3–5 business days. Shipping is complimentary on orders over ₹5,000 (₹100 standard fee otherwise). Unused items in original packaging may be returned within 14 days.
                </p>
              </Tab>
            </Tabs>
          </div>
        </div>

        {relatedProducts.length > 0 && (
          <div>
            <h2 className="section-heading mb-4">You May Also Love</h2>
            <Row className="g-3 g-md-4">
              {relatedProducts.map((item) => (
                <Col key={getProductId(item)} xs={12} sm={6} lg={3}>
                  <ProductCard product={item} />
                </Col>
              ))}
            </Row>
          </div>
        )}
      </Container>
    </section>
  );
};

export default ProductDetail;

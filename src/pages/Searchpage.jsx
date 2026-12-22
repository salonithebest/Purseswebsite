import React, { useEffect, useMemo, useState } from 'react';
import { Container, Row, Col, Form, Spinner, Offcanvas } from 'react-bootstrap';
import { useSearchParams } from 'react-router-dom';
import { FaFilter, FaSearch, FaTimes } from 'react-icons/fa';
import { useProducts } from '../context/ProductContext';
import ProductCard from '../components/ProductCard';
import { parsePrice } from '../utils/api';
import './Searchpage.css';

const PRICE_RANGES = [
  { key: 'under4000', label: 'Under ₹4,000', min: 0, max: 3999 },
  { key: '4000-7000', label: '₹4,000 – ₹7,000', min: 4000, max: 7000 },
  { key: 'over7000', label: 'Over ₹7,000', min: 7001, max: Infinity },
];

const SORT_OPTIONS = [
  { key: 'featured', label: 'Featured' },
  { key: 'price-asc', label: 'Price: Low to High' },
  { key: 'price-desc', label: 'Price: High to Low' },
  { key: 'rating', label: 'Top Rated' },
];

const getEffectivePrice = (p) => {
  const discount = parsePrice(p.discountPrice);
  const regular = parsePrice(p.price);
  return discount > 0 && discount < regular ? discount : regular;
};

const FilterControls = ({
  brands,
  categories,
  colors,
  brandFilter,
  setBrandFilter,
  categoryFilter,
  setCategoryFilter,
  colorFilter,
  setColorFilter,
  priceFilter,
  setPriceFilter,
  resetFilters,
  hasActiveFilters,
}) => (
  <div className="d-flex flex-column gap-4">
    <div>
      <div className="filter-group-title">Category</div>
      <div className="d-flex flex-wrap gap-2">
        {categories.map((cat) => (
          <button
            type="button"
            key={cat}
            className={`filter-chip ${categoryFilter === cat ? 'active' : ''}`}
            onClick={() => setCategoryFilter(categoryFilter === cat ? '' : cat)}
          >
            {cat}
          </button>
        ))}
      </div>
    </div>

    <div>
      <div className="filter-group-title">Brand</div>
      <div className="d-flex flex-wrap gap-2">
        {brands.map((brand) => (
          <button
            type="button"
            key={brand}
            className={`filter-chip ${brandFilter === brand ? 'active' : ''}`}
            onClick={() => setBrandFilter(brandFilter === brand ? '' : brand)}
          >
            {brand}
          </button>
        ))}
      </div>
    </div>

    <div>
      <div className="filter-group-title">Price</div>
      <div className="d-flex flex-wrap gap-2">
        {PRICE_RANGES.map((range) => (
          <button
            type="button"
            key={range.key}
            className={`filter-chip ${priceFilter === range.key ? 'active' : ''}`}
            onClick={() => setPriceFilter(priceFilter === range.key ? '' : range.key)}
          >
            {range.label}
          </button>
        ))}
      </div>
    </div>

    <div>
      <div className="filter-group-title">Color</div>
      <div className="d-flex flex-wrap gap-2">
        {colors.map((color) => (
          <button
            type="button"
            key={color}
            className={`filter-chip ${colorFilter === color ? 'active' : ''}`}
            onClick={() => setColorFilter(colorFilter === color ? '' : color)}
          >
            {color}
          </button>
        ))}
      </div>
    </div>

    {hasActiveFilters && (
      <button type="button" className="btn-luxury-outline w-100 py-2" onClick={resetFilters}>
        Reset All Filters
      </button>
    )}
  </div>
);

const SearchPage = () => {
  const { products: allProducts, loading } = useProducts();
  const [searchParams, setSearchParams] = useSearchParams();

  const [searchTerm, setSearchTerm] = useState(searchParams.get('q') || '');
  const [brandFilter, setBrandFilter] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('');
  const [colorFilter, setColorFilter] = useState('');
  const [priceFilter, setPriceFilter] = useState('');
  const [sortBy, setSortBy] = useState('featured');
  const [showMobileFilters, setShowMobileFilters] = useState(false);

  useEffect(() => {
    const q = searchParams.get('q') || '';
    setSearchTerm(q);
  }, [searchParams]);

  const brands = useMemo(
    () => [...new Set(allProducts.map((p) => p.brand).filter(Boolean))].sort(),
    [allProducts]
  );
  const categories = useMemo(
    () => [...new Set(allProducts.map((p) => p.category).filter(Boolean))].sort(),
    [allProducts]
  );
  const colors = useMemo(
    () => [...new Set(allProducts.map((p) => p.color).filter(Boolean))].sort(),
    [allProducts]
  );

  const filteredProducts = useMemo(() => {
    let list = [...allProducts];
    const query = searchTerm.trim().toLowerCase();

    if (query) {
      list = list.filter((p) => {
        const haystack = [p.title, p.name, p.brand, p.category, p.color, p.description]
          .filter(Boolean)
          .join(' ')
          .toLowerCase();
        return haystack.includes(query);
      });
    }

    if (brandFilter) list = list.filter((p) => p.brand === brandFilter);
    if (categoryFilter) list = list.filter((p) => p.category === categoryFilter);
    if (colorFilter) list = list.filter((p) => p.color === colorFilter);

    if (priceFilter) {
      const range = PRICE_RANGES.find((r) => r.key === priceFilter);
      if (range) {
        list = list.filter((p) => {
          const val = getEffectivePrice(p);
          return val >= range.min && val <= range.max;
        });
      }
    }

    if (sortBy === 'price-asc') {
      list.sort((a, b) => getEffectivePrice(a) - getEffectivePrice(b));
    } else if (sortBy === 'price-desc') {
      list.sort((a, b) => getEffectivePrice(b) - getEffectivePrice(a));
    } else if (sortBy === 'rating') {
      list.sort((a, b) => (b.rating || 0) - (a.rating || 0));
    }

    return list;
  }, [allProducts, searchTerm, brandFilter, categoryFilter, colorFilter, priceFilter, sortBy]);

  const handleSearchInput = (value) => {
    setSearchTerm(value);
    const trimmed = value.trim();
    if (trimmed) {
      setSearchParams({ q: trimmed }, { replace: true });
    } else {
      setSearchParams({}, { replace: true });
    }
  };

  const resetFilters = () => {
    setSearchTerm('');
    setBrandFilter('');
    setCategoryFilter('');
    setColorFilter('');
    setPriceFilter('');
    setSortBy('featured');
    setSearchParams({}, { replace: true });
  };

  const hasActiveFilters = Boolean(searchTerm || brandFilter || categoryFilter || colorFilter || priceFilter);

  const filterProps = {
    brands,
    categories,
    colors,
    brandFilter,
    setBrandFilter,
    categoryFilter,
    setCategoryFilter,
    colorFilter,
    setColorFilter,
    priceFilter,
    setPriceFilter,
    resetFilters,
    hasActiveFilters,
  };

  return (
    <div className="search-page">
      <Container>
        <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-end gap-3 mb-4">
          <div>
            <h1 className="section-heading mb-1">Shop All Handbags</h1>
            <p className="text-muted mb-0 small">
              Showing <strong>{filteredProducts.length}</strong> of {allProducts.length} pieces
            </p>
          </div>

          <div className="d-flex flex-wrap align-items-center gap-2">
            <div className="position-relative" style={{ minWidth: 220, flex: '1 1 220px' }}>
              <FaSearch
                size={13}
                color="#888"
                style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)' }}
              />
              <Form.Control
                type="search"
                value={searchTerm}
                onChange={(e) => handleSearchInput(e.target.value)}
                placeholder="Filter by name, brand..."
                style={{ paddingLeft: 34, borderRadius: 999, borderColor: 'var(--brand-border)' }}
              />
            </div>

            <Form.Select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              aria-label="Sort products"
              style={{ width: 'auto', borderRadius: 999, borderColor: 'var(--brand-border)' }}
            >
              {SORT_OPTIONS.map((opt) => (
                <option key={opt.key} value={opt.key}>
                  {opt.label}
                </option>
              ))}
            </Form.Select>

            <button
              type="button"
              className="btn-luxury-outline d-lg-none py-2 px-3"
              onClick={() => setShowMobileFilters(true)}
            >
              <FaFilter size={13} /> Filters
            </button>
          </div>
        </div>

        {/* Active filter pills */}
        {hasActiveFilters && (
          <div className="d-flex flex-wrap gap-2 mb-3">
            {searchTerm && (
              <button type="button" className="active-filter-tag" onClick={() => handleSearchInput('')}>
                Search: {searchTerm} <FaTimes size={10} />
              </button>
            )}
            {categoryFilter && (
              <button type="button" className="active-filter-tag" onClick={() => setCategoryFilter('')}>
                {categoryFilter} <FaTimes size={10} />
              </button>
            )}
            {brandFilter && (
              <button type="button" className="active-filter-tag" onClick={() => setBrandFilter('')}>
                {brandFilter} <FaTimes size={10} />
              </button>
            )}
            {colorFilter && (
              <button type="button" className="active-filter-tag" onClick={() => setColorFilter('')}>
                {colorFilter} <FaTimes size={10} />
              </button>
            )}
            {priceFilter && (
              <button type="button" className="active-filter-tag" onClick={() => setPriceFilter('')}>
                {PRICE_RANGES.find((r) => r.key === priceFilter)?.label} <FaTimes size={10} />
              </button>
            )}
          </div>
        )}

        <Row className="g-4">
          <Col lg={3} className="d-none d-lg-block">
            <div className="filter-panel">
              <div className="d-flex align-items-center gap-2 mb-3 pb-2 border-bottom">
                <FaFilter size={13} color="var(--brand-primary)" />
                <span className="fw-bold">Filters</span>
              </div>
              <FilterControls {...filterProps} />
            </div>
          </Col>

          <Col lg={9}>
            {loading && allProducts.length === 0 ? (
              <div className="text-center py-5">
                <Spinner animation="border" variant="success" />
              </div>
            ) : filteredProducts.length === 0 ? (
              <div className="bg-white border rounded-4 p-5 text-center">
                <h3 className="fw-bold mb-2">No matching handbags found</h3>
                <p className="text-muted mb-4">Try adjusting your search or clearing some filters.</p>
                <button type="button" className="btn-luxury" onClick={resetFilters}>
                  Clear All Filters
                </button>
              </div>
            ) : (
              <Row className="g-3 g-md-4">
                {filteredProducts.map((product) => (
                  <Col key={product.id || product._id} xs={12} sm={6} md={4}>
                    <ProductCard product={product} />
                  </Col>
                ))}
              </Row>
            )}
          </Col>
        </Row>
      </Container>

      <Offcanvas show={showMobileFilters} onHide={() => setShowMobileFilters(false)} placement="start">
        <Offcanvas.Header closeButton>
          <Offcanvas.Title className="fw-bold">Filters</Offcanvas.Title>
        </Offcanvas.Header>
        <Offcanvas.Body>
          <FilterControls {...filterProps} />
        </Offcanvas.Body>
      </Offcanvas>
    </div>
  );
};

export default SearchPage;

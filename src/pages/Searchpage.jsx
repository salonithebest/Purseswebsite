import React, { useState, useEffect } from "react";
import productsData from '../assets/products.js';
import "./Searchpage.css";

const SearchPage = () => {
  const [products, setProducts] = useState(productsData);
  const [searchTerm, setSearchTerm] = useState("");
  const [brandFilter, setBrandFilter] = useState("");
  const [priceFilter, setPriceFilter] = useState("");

  const brands = [...new Set(productsData.map(p => p.brand))];

  const filterByPrice = (price) => {
    if (price === "under2000") {
      return productsData.filter(p => p.price < 2000);
    } else if (price === "2000-5000") {
      return productsData.filter(p => p.price >= 2000 && p.price <= 5000);
    } else if (price === "over5000") {
      return productsData.filter(p => p.price > 5000);
    }
    return productsData;
  };

  useEffect(() => {
    let filtered = productsData;

    if (searchTerm) {
      filtered = filtered.filter(p =>
        p.name.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    if (brandFilter) {
      filtered = filtered.filter(p => p.brand === brandFilter);
    }
    if (priceFilter) {
      filtered = filterByPrice(priceFilter).filter(p =>
        !brandFilter || p.brand === brandFilter
      );
    }

    setProducts(filtered);
  }, [searchTerm, brandFilter, priceFilter]);

  return (
    <div className="search-container">
      <div className="filter-sidebar">
      

        <h3>Brand</h3>
        <div className="brand-buttons">
          {brands.map((brand) => (
            <button
              key={brand}
              className={brandFilter === brand ? "active" : ""}
              onClick={() => setBrandFilter(brand)}
            >
              {brand}
            </button>
          ))}
        </div>

        <h3>Price</h3>
        <div className="price-buttons">
          <button onClick={() => setPriceFilter("under2000")}>Under $2000</button>
          <button onClick={() => setPriceFilter("2000-5000")}>$2000 - $5000</button>
          <button onClick={() => setPriceFilter("over5000")}>Over $5000</button>
        </div>

        <button className="reset-btn" onClick={() => {
          setSearchTerm("");
          setBrandFilter("");
          setPriceFilter("");
        }}>
          Reset Filters
        </button>
      </div>

      <div className="products-grid">
        {products.map((product, idx) => (
          <div className="product-card" key={idx}>
            <img src={product.image} alt={product.name} />
            <h4>{product.name}</h4>
            <p className="price">${product.price.toLocaleString()}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SearchPage;
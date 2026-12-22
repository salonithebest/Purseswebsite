import React, { useEffect, useState } from 'react';
import { Form, InputGroup } from 'react-bootstrap';
import { FaSearch, FaTimes } from 'react-icons/fa';
import { useLocation, useNavigate } from 'react-router-dom';

const suggestions = [
  'Dior Saddle Bag',
  'Chanel Classic Flap',
  'Louis Vuitton Tote',
  'Gucci Marmont Mini',
  'Prada Saffiano Tote',
  'Evening Clutch',
];

const Search = ({ onSubmitted }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const [query, setQuery] = useState('');
  const [placeholderIndex, setPlaceholderIndex] = useState(0);

  useEffect(() => {
    if (location.pathname === '/search') {
      const params = new URLSearchParams(location.search);
      setQuery(params.get('q') || '');
    }
  }, [location.pathname, location.search]);

  useEffect(() => {
    const interval = setInterval(() => {
      setPlaceholderIndex((prev) => (prev + 1) % suggestions.length);
    }, 2800);
    return () => clearInterval(interval);
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = query.trim();
    navigate(trimmed ? `/search?q=${encodeURIComponent(trimmed)}` : '/search');
    if (onSubmitted) onSubmitted();
  };

  const handleClear = () => {
    setQuery('');
    if (location.pathname === '/search') {
      navigate('/search');
    }
  };

  return (
    <Form onSubmit={handleSubmit} className="search-bar-wrapper" role="search">
      <InputGroup className="search-bar-group">
        <InputGroup.Text className="ps-3 pe-1">
          <FaSearch color="#66706b" size={14} aria-hidden="true" />
        </InputGroup.Text>
        <Form.Control
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={`Search "${suggestions[placeholderIndex]}"`}
          aria-label="Search handbags"
        />
        {query && (
          <button
            type="button"
            onClick={handleClear}
            aria-label="Clear search"
            style={{
              background: 'none',
              border: 'none',
              padding: '0 8px',
              color: '#888',
              display: 'flex',
              alignItems: 'center',
              cursor: 'pointer',
            }}
          >
            <FaTimes size={12} />
          </button>
        )}
        <button
          type="submit"
          aria-label="Submit search"
          style={{
            background: 'var(--brand-primary)',
            color: '#fff',
            border: 'none',
            padding: '0 16px',
            fontSize: '0.82rem',
            fontWeight: 600,
            cursor: 'pointer',
          }}
        >
          Search
        </button>
      </InputGroup>
    </Form>
  );
};

export default Search;

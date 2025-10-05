import React, { useState, useEffect } from 'react';
import { Form, InputGroup } from 'react-bootstrap';
import { FaSearch } from 'react-icons/fa';
import { useLocation, useNavigate } from 'react-router-dom';
import '../App.css'; 

const suggestions = [
  'dior bags',
  'Chanel bags',
  'Louis Vuitton Bags',
  'Gucci Bags',
  'Prada Bags',
  'Saint Laurent Bags',
  'LOEWE Bags',
];

const Search = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [isSearchPage, setIsSearchPage] = useState(false);

  const redirectToSearchpage = () => {
    navigate("/search");
  };

  useEffect(() => {
    if (location.pathname === '/search') {
      setIsSearchPage(true);
    } else {
      setIsSearchPage(false); // Handle case when navigating away from search
    }
  }, [location.pathname]);

  const [focused, setFocused] = useState(false);
  const [placeholderIndex, setPlaceholderIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setPlaceholderIndex((prev) => (prev + 1) % suggestions.length);
    }, 800);
    return () => clearInterval(interval);
  }, []);

  return (
    <InputGroup
      className={`search-bar transition ${focused ? 'expanded' : ''}`}
      style={{
        maxWidth: focused ? 700 : 500,
        margin: '0 auto',
        transition: 'max-width 0.4s cubic-bezier(0.4,0,0.2,1)',
      }}
    >
      <InputGroup.Text className="bg-white border-end-0">
        <FaSearch color="#888" />
      </InputGroup.Text>
      <Form.Control
        type="text"
        placeholder={
          isSearchPage
            ? 'Search for gucci,prada and more...'
            : !focused
              ? `Search "${suggestions[placeholderIndex]}"`
              : ''
        }
        className="border-start-0"
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        onClick={redirectToSearchpage}
        style={{
          boxShadow: 'none',
          borderLeft: '0',
          transition: 'width 0.4s cubic-bezier(0.4,0,0.2,1)',
          backgroundColor: '#f8f9fa',
        }}
      />
    </InputGroup>
  );
};

export default Search;

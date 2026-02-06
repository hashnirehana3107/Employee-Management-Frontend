import React from 'react';
import { FiSearch } from 'react-icons/fi';
import './SearchBar.css';

const SearchBar = ({ searchTerm, setSearchTerm }) => {
  return (
    <div className="search-bar-container">
      <div className="search-input-wrapper">
        <FiSearch className="search-icon" />

        <input
          type="text"
          className="search-input"
          placeholder="Search employees by name, email, department, or role..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />

        {searchTerm && (
          <button 
            className="search-clear-btn"
            onClick={() => setSearchTerm('')}
          >
            ×
          </button>
        )}
      </div>
    </div>
  );
};

export default SearchBar;

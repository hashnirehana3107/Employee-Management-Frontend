import React from 'react';
import './FilterBar.css';
import { 
  FiFilter,       
  FiBriefcase,    
  FiClock,  
  FiRefreshCw,    
  FiSearch,       
  FiX,            
  FiUser          
} from 'react-icons/fi';

const FilterBar = ({ 
  filters, 
  setFilters, 
  handleClearAll, 
  hasActiveFilters,
  searchTerm,
  setSearchTerm 
}) => {
  return (
    <div className="filter-bar-container">
      
        <h4 className="filter-title"><FiFilter/> Filters</h4>
      
      <div className="filter-controls-row">
        <div className="filter-group">
          <label className="filter-label"><FiBriefcase className="filter-icon" /> Employment Type</label>
          <select
            value={filters.employmentType || ''}
            onChange={(e) => setFilters(prev => ({ 
              ...prev, 
              employmentType: e.target.value || '' 
            }))}
            className="filter-select"
          >
            <option value="">All Types</option>
            <option value="Full-Time">Full-Time</option>
            <option value="Part-Time">Part-Time</option>
            <option value="Contract">Contract</option>
            <option value="Intern">Intern</option>
          </select>
        </div>

        <div className="filter-group">
          <label className="filter-label"><FiClock className="filter-icon" /> Status</label>
          <select
            value={filters.status || ''}
            onChange={(e) => setFilters(prev => ({ 
              ...prev, 
              status: e.target.value || '' 
            }))}
            className="filter-select"
          >
            <option value="">All Status</option>
            <option value="Active">Active</option>
            <option value="On Leave">On Leave</option>
            <option value="Resigned">Resigned</option>
          </select>
        </div>

        <button 
          className="secondary-btn clear-filters-btn" 
          onClick={handleClearAll}
          disabled={!hasActiveFilters}
        >
         <FiRefreshCw className="filter-icon" /> Clear Filters
        </button>
      </div>

      
      {hasActiveFilters && (
        <div className="active-filters">
          <span className="active-filters-label">Active Filters:</span>
          {searchTerm && (
            <span className="filter-tag">
              Search: "{searchTerm}"
              <button 
                className="filter-tag-remove"
                onClick={() => setSearchTerm('')}
              ><FiX className="filter-tag-remove-icon" /> 
              </button>
            </span>
          )}
          {filters.employmentType && (
            <span className="filter-tag">
              Type: {filters.employmentType}
              <button 
                className="filter-tag-remove"
                onClick={() => setFilters(prev => ({ ...prev, employmentType: '' }))}
              >
               <FiX className="filter-tag-remove-icon" /> 
              </button>
            </span>
          )}
          {filters.status && (
            <span className="filter-tag">
              Status: {filters.status}
              <button 
                className="filter-tag-remove"
                onClick={() => setFilters(prev => ({ ...prev, status: '' }))}
              >
               <FiX className="filter-tag-remove-icon" /> 
              </button>
            </span>
          )}
        </div>
      )}
    </div>
  );
};

export default FilterBar;
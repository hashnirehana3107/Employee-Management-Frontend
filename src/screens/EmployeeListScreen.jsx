import React, { useState, useMemo } from 'react';
import EmployeeCard from '../components/EmployeeCard';
import SearchBar from '../components/SearchBar';
import FilterBar from '../components/FilterBar';
import { useEmployees } from '../store/useEmployees';
import './EmployeeListScreen.css';
import { 
  FiPlus,        
  FiCheck,       
  FiX,                  
  FiTrash2,      
  FiFilter,      
  FiUsers,     
  FiCheckCircle, 
  FiRefreshCw    
} from 'react-icons/fi';


const EmployeeListScreen = ({ onViewEmployee, onEditEmployee, onAddEmployee }) => {

  const { employees, loading, deleteEmployee } = useEmployees();
  
  const [searchTerm, setSearchTerm] = useState('');
  const [filters, setFilters] = useState({
    employmentType: '',
    status: '',
    sortBy: 'name'
  });
  const [showDeleteModal, setShowDeleteModal] = useState(null);
  const [showDeleteSuccess, setShowDeleteSuccess] = useState(false);

 
  const filteredEmployees = useMemo(() => {
    let filtered = [...employees];


    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      filtered = filtered.filter(emp =>
        emp.fullName?.toLowerCase().includes(term) ||
        emp.email?.toLowerCase().includes(term) ||
        emp.department?.toLowerCase().includes(term) ||
        emp.role?.toLowerCase().includes(term)
      );
    }

    // Apply filters
    if (filters.employmentType) {
      filtered = filtered.filter(emp => emp.employmentType === filters.employmentType);
    }
    if (filters.status) {
      filtered = filtered.filter(emp => emp.status === filters.status);
    }

    // Apply sorting
    filtered.sort((a, b) => {
      switch (filters.sortBy) {
        case 'name':
          return a.fullName?.localeCompare(b.fullName);
        case 'nameDesc':
          return b.fullName?.localeCompare(a.fullName);
        case 'date':
          return new Date(b.joinDate) - new Date(a.joinDate);
        case 'dateDesc':
          return new Date(a.joinDate) - new Date(b.joinDate);
        case 'salary':
          return (b.salary || 0) - (a.salary || 0);
        case 'salaryAsc':
          return (a.salary || 0) - (b.salary || 0);
        default:
          return 0;
      }
    });

    return filtered;
  }, [employees, searchTerm, filters]);

  // Handle employee deletion
  const handleDelete = async (id) => {
    const result = await deleteEmployee(id);
    setShowDeleteModal(null);
    
    if (result?.success) {
      setShowDeleteSuccess(true);
      setTimeout(() => setShowDeleteSuccess(false), 3000);
    }
  };

  // Clear all filters
  const handleClearAll = () => {
    setSearchTerm('');
    setFilters({
      employmentType: '',
      status: '',
      sortBy: 'name'
    });
  };

  // Check filters are active
  const hasActiveFilters = searchTerm || filters.employmentType || filters.status;

  // Calculate stats
  const activeEmployees = employees.filter(e => e.status === 'Active').length;
  const totalEmployees = employees.length;

  // Loading state
  if (loading && employees.length === 0) {
    return (
      <div className="loading-container">
        <div className="loading-spinner"></div>
        <p className="loading-text">Loading employees...</p>
      </div>
    );
  }

  return (
    <div className="employee-list-screen">
      {/* Success Toast for Delete */}
      {showDeleteSuccess && (
        <div className="success-toast">
          <div className="success-icon"><FiCheck size={16} /></div>
          <div className="success-content">
            <p className="success-text">Employee deleted successfully</p>
          </div>
          <button 
            className="toast-close"
            onClick={() => setShowDeleteSuccess(false)}
          >
           <FiX size={16} />
          </button>
        </div>
      )}

      
      <div className="screen-header">
        <h1 className="screen-title">Employee Management</h1>
        <p className="screen-subtitle">Manage your team members efficiently</p>
        <button className="primary-btn" onClick={onAddEmployee}>
          <FiPlus /> Add New Employee
        </button>
      </div>


      <div className="stats-container">
        <div className="stat-card">
          <span className="stat-number">{totalEmployees}</span>
          <span className="stat-label"> <FiUsers /> Total Employees</span>
        </div>
        <div className="stat-card">
          <span className="stat-number">{filteredEmployees.length}</span>
          <span className="stat-label"> <FiFilter />Showing</span>
        </div>
        <div className="stat-card">
          <span className="stat-number">{activeEmployees}</span>
          <span className="stat-label"><FiCheckCircle /> Active</span>
        </div>
      </div>

      
      <div className="content-card">
     
        <SearchBar
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
        />

        
        <FilterBar
          filters={filters}
          setFilters={setFilters}
          handleClearAll={handleClearAll}
          hasActiveFilters={hasActiveFilters}
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
        />

        
        {loading && employees.length > 0 && (
          <div className="loading-overlay">
            <div className="loading-spinner small"></div>
          </div>
        )}

 
        <div className="content-header">
          <h3 className="content-title">
           <FiUsers /> Employee List {filteredEmployees.length > 0 && `(${filteredEmployees.length})`}
          </h3>
          <div className="sort-control">
            <span className="sort-label">Sort by:</span>
            <select 
            
              value={filters.sortBy}
              onChange={(e) => setFilters(prev => ({ ...prev, sortBy: e.target.value }))}
              className="filter-select"
            >
              <option value="name">Name (A-Z)</option>
              <option value="nameDesc">Name (Z-A)</option>
              <option value="date">Join Date (Newest)</option>
              <option value="dateDesc">Join Date (Oldest)</option>
              <option value="salary">Salary (High to Low)</option>
              <option value="salaryAsc">Salary (Low to High)</option>
            </select>
          </div>
        </div>

        
        <div className="employee-list">
          {filteredEmployees.length === 0 ? (
            <div className="employee-list-empty">
              <div className="empty-icon"><FiUsers size={64} /></div>
              <h3 className="empty-title">No employees found</h3>
              <p className="empty-message">
                {hasActiveFilters
                  ? 'No employees match your current filters. Try adjusting your search criteria.'
                  : 'Start building your team by adding the first employee.'}
              </p>
              {!hasActiveFilters && (
                <button className="el-primary-btn" onClick={onAddEmployee}>
                  <FiPlus size={18} /> Add First Employee
                </button>
              )}
              {hasActiveFilters && (
                <button className="el-secondary-btn" onClick={handleClearAll}>
                <FiRefreshCw size={18} />  Clear All Filters
                </button>
              )}
            </div>
          ) : (
            <div className="el-employee-grid">
              {filteredEmployees.map(employee => (
                <EmployeeCard
                  key={employee.id}
                  employee={employee}
                  onView={() => onViewEmployee(employee.id)}
                  onEdit={() => onEditEmployee(employee.id)}
                  onDelete={() => setShowDeleteModal(employee.id)}
                />
              ))}
            </div>
          )}
        </div>
      </div>

     
      {showDeleteModal && (
        <div className="d-modal-overlay">
          <div className="d-modal">
            <h3 className="d-modal-title">Confirm Delete</h3>
            <p className="d-modal-message">
              Are you sure you want to delete this employee? This action cannot be undone.
            </p>
            <div className="d-modal-actions">
              <button
                className="d-secondary-btn"
                onClick={() => setShowDeleteModal(null)}
              >
               <FiX size={14} /> Cancel
              </button>
              <button
                className="d-danger-btn"
                onClick={() => handleDelete(showDeleteModal)}
              >
               <FiTrash2 size={14} /> Delete Employee
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};



export default EmployeeListScreen;
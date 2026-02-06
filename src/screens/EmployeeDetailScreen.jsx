import React, { useState, useEffect, useCallback } from 'react';
import { useEmployees } from '../store/useEmployees';
import './EmployeeDetailScreen.css';
import { 
  FiArrowLeft, 
  FiEdit,     
  FiTrash2,    
  FiMail,      
  FiPhone,    
  FiBriefcase, 
  FiCalendar,  
  FiDollarSign, 
  FiUser,  
  FiClock,     
  FiGrid    
} from 'react-icons/fi';



const EmployeeDetailScreen = ({ id, onBack, onEditEmployee }) => {
  const { getEmployeeById, deleteEmployee } = useEmployees();
  
  const [employee, setEmployee] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  const loadEmployee = useCallback(async () => {
    setLoading(true);
    const data = await getEmployeeById(id);
    setEmployee(data);
    setLoading(false);
  }, [id, getEmployeeById]);

  useEffect(() => {
    if (id) {
      loadEmployee();
    }
  }, [id, loadEmployee]);

  const handleDelete = async () => {
    await deleteEmployee(id);
    onBack();
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner"></div>
        <p>Loading employee details...</p>
      </div>
    );
  }

  if (!employee) {
    return (
      <div className="not-found">
        <h2>Employee not found</h2>
        <button onClick={onBack} className="back-btn">
          <FiArrowLeft /> Back to List
        </button>
      </div>
    );
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'Active': return '#10b981';
      case 'On Leave': return '#f59e0b';
      case 'Resigned': return '#ef4444';
      default: return '#6b7280';
    }
  };

  return (
    <div className="employee-detail-screen">
      <div className="detail-header">
        <button onClick={onBack} className="back-btn">
          <FiArrowLeft /> Back to List
        </button>
        
       
        <div className="header-actions">
          <button 
            className="ed-edit-btn"
            onClick={() => onEditEmployee(employee.id)}
          >
            <FiEdit /> Edit
          </button>
          <button 
            className="ed-delete-btn"
            onClick={() => setShowDeleteModal(true)}
          >
            <FiTrash2 /> Delete
          </button>
        </div>
      </div>

      <div className="employee-profile">
        <div className="profile-header">
          <div className="avatar">
            {employee.fullName.charAt(0)}
          </div>
          <div className="profile-info">
            <h1 className="employee-name">{employee.fullName}</h1>
            <div className="profile-meta">
              <span className="role">{employee.role}</span>
              <span 
                className="status"
                style={{ backgroundColor: getStatusColor(employee.status) }}
              >
                {employee.status}
              </span>
              <span className="employment-type">{employee.employmentType}</span>
            </div>
          </div>
        </div>

        <div className="profile-details">
          <div className="detail-section">
            <h3>Contact Information</h3>
            <div className="detail-grid">
              <div className="detail-item">
                <span className="detail-label"><FiMail className="detail-icon" /> Email</span>
                <span className="detail-value">{employee.email}</span>
              </div>
              <div className="detail-item">
                <span className="detail-label"><FiPhone className="detail-icon" /> Phone</span>
                <span className="detail-value">{employee.phone}</span>
              </div>
            </div>
          </div>

          <div className="detail-section">
            <h3>Employment Details</h3>
            <div className="detail-grid">
              <div className="detail-item">
                <span className="detail-label"><FiGrid className="detail-icon" /> Department</span>
                <span className="detail-value">{employee.department}</span>
              </div>
              <div className="detail-item">
                <span className="detail-label"><FiUser className="detail-icon" /> Role</span>
                <span className="detail-value">{employee.role}</span>
              </div>
              <div className="detail-item">
                <span className="detail-label"><FiCalendar className="detail-icon" /> Join Date</span>
                <span className="detail-value">{employee.joinDate}</span>
              </div>
              <div className="detail-item">
                <span className="detail-label"><FiBriefcase className="detail-icon" /> Employment Type</span>
                <span className="detail-value">{employee.employmentType}</span>
              </div>
            </div>
          </div>

          <div className="detail-section">
            <h3>Compensation & Status</h3>
            <div className="detail-grid">
              <div className="detail-item">
                <span className="detail-label"><FiDollarSign className="detail-icon" /> Salary</span>
                <span className="detail-value salary">
                  ${employee.salary ? employee.salary.toLocaleString() : 'N/A'}
                </span>
              </div>
              <div className="detail-item">
                <span className="detail-label"><FiClock className="detail-icon" /> Status</span>
                <span 
                  className="detail-value status-badge"
                  style={{ backgroundColor: getStatusColor(employee.status) }}
                >
                  {employee.status}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

     
      {showDeleteModal && (
        <div className="modal-overlay">
          <div className="modal">
            <h3 className="modal-title">Confirm Delete</h3>
            <p className="modal-message">
              Are you sure you want to delete {employee.fullName}? This action cannot be undone.
            </p>
            <div className="modal-actions">
              <button
                className="cancel-btn"
                onClick={() => setShowDeleteModal(false)}
              >
                Cancel
              </button>
              <button
                className="confirm-delete-btn"
                onClick={handleDelete}
              >
                Delete Employee
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default EmployeeDetailScreen;
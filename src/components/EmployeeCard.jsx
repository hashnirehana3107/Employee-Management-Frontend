import React from 'react';
import './EmployeeCard.css';
import { 
  FiEdit,       
  FiEye,       
  FiTrash2,
  FiBriefcase,
  FiAward,
  FiClock
  
} from 'react-icons/fi';


const EmployeeCard = ({ 
  employee, 
  onView, 
  onEdit, 
  onDelete, 
  isNew = false,
}) => {
  const statusClass = employee.status.toLowerCase().replace(' ', '-');
  
  return (
    <div className={`employee-card ${isNew ? 'new-employee' : ''}`}>
      
    
      <div className="card-header">
        <div className="header-left">
          <div className="avatar-circle">
            {employee.fullName.charAt(0).toUpperCase()}
          </div>
          <div className="header-info">
            <h3 className="ec-employee-name">{employee.fullName}</h3>
            <div className="header-tags">
              <span className="role-tag"><FiAward size={13} className="icon" /> {employee.role}</span>
              <span className="department-tag"><FiBriefcase size={13} className="icon" /> {employee.department}</span>
            </div>
          </div>
        </div>
        
        <div className="header-right">
          
          <span className={`status-tag ${statusClass}`} >
             <FiClock size={12} className="icon" />  
            {employee.status}
          </span>
        </div>
      </div>

  
      <div className="card-actions">
        <button 
          className="action-btn view-btn" 
          onClick={() => onView(employee.id)}
        >
          <span className="btn-icon"><FiEye size={16} /></span>
          View
        </button>
        
        <button 
          className="action-btn edit-btn" 
          onClick={() => onEdit(employee.id)}
        >
          <span className="btn-icon"><FiEdit size={16} /></span>
          Edit
        </button>
        
        <button 
          className="action-btn delete-btn" 
          onClick={() => onDelete(employee.id)}
        >
          <span className="btn-icon"><FiTrash2 size={16} /></span>
          Delete
        </button>
      </div>
    </div>
  );
};

export default EmployeeCard;
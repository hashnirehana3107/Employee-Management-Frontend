import React, { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { employeeSchema } from '../utils/validators';
import { DEPARTMENTS, ROLES, EMPLOYMENT_TYPES, STATUS_OPTIONS } from '../utils/constants';
import './EmployeeForm.css';
import { 
  FiUser, FiMail, FiPhone, FiBriefcase, 
  FiAward, FiCalendar, FiDollarSign, FiClock,  FiGrid
} from 'react-icons/fi';

const EmployeeForm = ({ initialData, onSubmit, onCancel, isEditing }) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    setError
  } = useForm({
    defaultValues: initialData || {
      fullName: '',
      email: '',
      phone: '',
      department: '',
      role: '',
      employmentType: '',
      joinDate: '',
      salary: '',
      status: ''
    }
  });

  useEffect(() => {
    if (initialData) {
      reset(initialData);
    }
  }, [initialData, reset]);

  const handleFormSubmit = (data) => {
    const validation = employeeSchema.validate(data);
    
    if (!validation.isValid) {
      
      Object.keys(validation.errors).forEach(key => {
        setError(key, {
          type: 'manual',
          message: validation.errors[key]
        });
      });
      return;
    }

    onSubmit({
      ...data,
      salary: data.salary ? Number(data.salary) : null
    });
  };

  return (
    <form onSubmit={handleSubmit(handleFormSubmit)} className="employee-form">
      <div className="form-grid">
        <div className="form-group">
          <label className="form-label"> <FiUser /> Full Name *</label>
          <input
            {...register('fullName')}
            type="text"
            className={`form-input ${errors.fullName ? 'error' : ''}`}
            placeholder="Enter full name"
          />
          {errors.fullName && (
            <span className="error-message">{errors.fullName.message}</span>
          )}
        </div>

        <div className="form-group">
          <label className="form-label"> <FiMail /> Email *</label>
          <input
            {...register('email')}
            type="email"
            className={`form-input ${errors.email ? 'error' : ''}`}
            placeholder="Enter email"
          />
          {errors.email && (
            <span className="error-message">{errors.email.message}</span>
          )}
        </div>

        <div className="form-group">
          <label className="form-label"> <FiPhone /> Phone *</label>
          <input
            {...register('phone')}
            type="text"
            className={`form-input ${errors.phone ? 'error' : ''}`}
            placeholder="Enter phone number"
          />
          {errors.phone && (
            <span className="error-message">{errors.phone.message}</span>
          )}
        </div>

        <div className="form-group">
          <label className="form-label"> <FiGrid /> Department *</label>
          <input
            type="text"
            {...register('department')}
            className={`form-input ${errors.department ? 'error' : ''}`}
             placeholder="Enter department"
          />
            
          {errors.department && (
            <span className="error-message">{errors.department.message}</span>
          )}
        </div>

        <div className="form-group">
          <label className="form-label"> <FiAward /> Role *</label>
          <input
            {...register('role')}
            type="text"
            className={`form-input ${errors.role ? 'error' : ''}`}
            placeholder="Enter role"
          />
           
            
          {errors.role && (
            <span className="error-message">{errors.role.message}</span>
          )}
        </div>

        <div className="form-group">
          <label className="form-label"> <FiBriefcase /> Employment Type *</label>
          <select
            {...register('employmentType')}
            className={`form-select ${errors.employmentType ? 'error' : ''}`}
          >
            <option value="">Select Type</option>
            {EMPLOYMENT_TYPES.map(type => (
              <option key={type} value={type}>{type}</option>
            ))}
          </select>
          {errors.employmentType && (
            <span className="error-message">{errors.employmentType.message}</span>
          )}
        </div>

        <div className="form-group">
          <label className="form-label"> <FiCalendar /> Join Date *</label>
          <input
            {...register('joinDate')}
            type="date"
            className={`form-input ${errors.joinDate ? 'error' : ''}`}
          />
          {errors.joinDate && (
            <span className="error-message">{errors.joinDate.message}</span>
          )}
        </div>

        <div className="form-group">
          <label className="form-label"> <FiDollarSign /> Salary (Optional)</label>
          <input
            {...register('salary')}
            type="number"
            className={`form-input ${errors.salary ? 'error' : ''}`}
            placeholder="Enter salary"
            step="1000"
          />
          {errors.salary && (
            <span className="error-message">{errors.salary.message}</span>
          )}
        </div>

        <div className="form-group">
          <label className="form-label"> <FiClock /> Status *</label>
          <select
            {...register('status')}
            className={`form-select ${errors.status ? 'error' : ''}`}
          >
            <option value="">Select Status</option>
            {STATUS_OPTIONS.map(status => (
              <option key={status} value={status}>{status}</option>
            ))}
          </select>
          {errors.status && (
            <span className="error-message">{errors.status.message}</span>
          )}
        </div>
      </div>

      <div className="form-actions">
        <button type="submit" className="submit-btn">
          {isEditing ? 'Update Employee' : 'Add Employee'}
        </button>
        <button type="button" className="cancel-btn" onClick={onCancel}>
          Cancel
        </button>
      </div>
    </form>
  );
};

export default EmployeeForm;
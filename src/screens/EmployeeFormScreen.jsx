import React, { useState, useEffect, useCallback } from 'react';
import EmployeeForm from '../components/EmployeeForm';
import { useEmployees } from '../store/useEmployees';
import './EmployeeFormScreen.css';
import {  FiArrowLeft, FiX} from 'react-icons/fi';

const EmployeeFormScreen = ({ id, onBack }) => {
  const { addEmployee, updateEmployee, getEmployeeById } = useEmployees();
  
  const [initialData, setInitialData] = useState(null);
  const [loading, setLoading] = useState(!!id);
  const [showSuccess, setShowSuccess] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');

  const loadEmployee = useCallback(async () => {
    setLoading(true);
    const employee = await getEmployeeById(id);
    setInitialData(employee);
    setLoading(false);
  }, [id, getEmployeeById]);

  useEffect(() => {
    if (id) {
      loadEmployee();
    }
  }, [id, loadEmployee]);

  const handleSubmit = async (data) => {
    setLoading(true);
    try {
      if (id) {
        await updateEmployee(id, data);
        setSuccessMessage('Employee updated successfully!');
      } else {
        await addEmployee(data);
        setSuccessMessage('Employee added successfully!');
      }
      
      setShowSuccess(true);
      
      
      setTimeout(() => {
        setShowSuccess(false);
        onBack();
      }, 3000);
      
    } catch (error) {
      console.error('Error saving employee:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading && !initialData && id) {
    return (
      <div className="loading-container">
        <div className="loading-spinner"></div>
        <p>Loading employee data...</p>
      </div>
    );
  }

  return (
    <div className="employee-form-screen">
      <div className="form-screen-header">
        <button onClick={onBack} className="back-btn">
          <FiArrowLeft /> Back to List
        </button>
        <h1 className="screen-title">
          {id ? 'Edit Employee' : 'Add New Employee'}
        </h1>
      </div>

      {showSuccess && (
        <div className="success-toast">
          <div className="success-icon">✓</div>
          <div className="success-content">
            <p className="success-title">Success!</p>
            <p className="success-message">{successMessage}</p>
          </div>
          <button 
            className="toast-close"
            onClick={() => setShowSuccess(false)}
          >
            <FiX />
          </button>
        </div>
      )}

      <div className="form-container">
        <EmployeeForm
          initialData={initialData}
          onSubmit={handleSubmit}
          onCancel={onBack}
          isEditing={!!id}
        />
      </div>

      {loading && (
        <div className="loading-overlay">
          <div className="loading-spinner"></div>
          <p>Saving employee...</p>
        </div>
      )}
    </div>
  );
};

export default EmployeeFormScreen;
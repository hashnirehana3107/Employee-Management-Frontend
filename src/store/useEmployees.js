import { useState, useEffect, useCallback } from 'react';
import { employeeApi } from '../services/employeeApi';

export const useEmployees = () => {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Fetch all employees
  const fetchEmployees = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await employeeApi.getAll();
      setEmployees(data);
    } catch (err) {
      setError('Failed to fetch employees');
      console.error('Fetch error:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  // Initial fetch
  useEffect(() => {
    fetchEmployees();
  }, [fetchEmployees]);

  // Get single employee by ID
  const getEmployeeById = useCallback(async (id) => {
    setLoading(true);
    try {
      const employee = await employeeApi.getById(id);
      return employee;
    } catch (err) {
      setError('Failed to fetch employee');
      console.error('Get by ID error:', err);
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  // Add employee
  const addEmployee = async (employeeData) => {
    setLoading(true);
    setError(null);
    try {
      const newEmployee = await employeeApi.create(employeeData);
      setEmployees(prev => [...prev, newEmployee]);
      return { success: true, data: newEmployee };
    } catch (err) {
      setError('Failed to add employee');
      console.error('Add error:', err);
      return { success: false, error: err.message };
    } finally {
      setLoading(false);
    }
  };

  // Update employee
  const updateEmployee = async (id, employeeData) => {
    setLoading(true);
    setError(null);
    try {
      const updatedEmployee = await employeeApi.update(id, employeeData);
      setEmployees(prev => 
        prev.map(emp => emp.id === id ? updatedEmployee : emp)
      );
      return { success: true, data: updatedEmployee };
    } catch (err) {
      setError('Failed to update employee');
      console.error('Update error:', err);
      return { success: false, error: err.message };
    } finally {
      setLoading(false);
    }
  };

  // Delete employee
  const deleteEmployee = async (id) => {
    setLoading(true);
    setError(null);
    try {
      await employeeApi.delete(id);
      setEmployees(prev => prev.filter(emp => emp.id !== id));
      return { success: true };
    } catch (err) {
      setError('Failed to delete employee');
      console.error('Delete error:', err);
      return { success: false, error: err.message };
    } finally {
      setLoading(false);
    }
  };

  // Search employees (client-side filtering)
  const searchEmployees = useCallback((searchTerm) => {
    if (!searchTerm.trim()) return employees;
    
    const term = searchTerm.toLowerCase();
    return employees.filter(employee =>
      employee.fullName.toLowerCase().includes(term) ||
      employee.email.toLowerCase().includes(term) ||
      employee.department.toLowerCase().includes(term) ||
      employee.role.toLowerCase().includes(term)
    );
  }, [employees]);

  // Filter employees
  const filterEmployees = useCallback((filters) => {
    let filtered = [...employees];

    if (filters.department) {
      filtered = filtered.filter(emp => emp.department === filters.department);
    }

    if (filters.employmentType) {
      filtered = filtered.filter(emp => emp.employmentType === filters.employmentType);
    }

    if (filters.status) {
      filtered = filtered.filter(emp => emp.status === filters.status);
    }

    if (filters.minSalary) {
      filtered = filtered.filter(emp => emp.salary >= filters.minSalary);
    }

    if (filters.maxSalary) {
      filtered = filtered.filter(emp => emp.salary <= filters.maxSalary);
    }

    return filtered;
  }, [employees]);

  // Sort employees
  const sortEmployees = useCallback((employeesList, sortBy, sortOrder = 'asc') => {
    if (!employeesList || employeesList.length === 0) return employeesList;
    
    const sorted = [...employeesList];
    
    sorted.sort((a, b) => {
      let aValue = a[sortBy];
      let bValue = b[sortBy];

      // Handle undefined or null values
      if (aValue === undefined || aValue === null) aValue = '';
      if (bValue === undefined || bValue === null) bValue = '';

      // Handle string comparison
      if (typeof aValue === 'string') {
        aValue = aValue.toLowerCase();
        bValue = bValue.toLowerCase();
      }

      // Handle number comparison
      if (typeof aValue === 'number' && typeof bValue === 'number') {
        return sortOrder === 'asc' ? aValue - bValue : bValue - aValue;
      }

      // String comparison
      if (aValue < bValue) return sortOrder === 'asc' ? -1 : 1;
      if (aValue > bValue) return sortOrder === 'asc' ? 1 : -1;
      return 0;
    });

    return sorted;
  }, []);

  return {
    employees,
    loading,
    error,
    fetchEmployees,
    getEmployeeById,
    addEmployee,
    updateEmployee,
    deleteEmployee,
    searchEmployees,
    filterEmployees,
    sortEmployees,
  };
};
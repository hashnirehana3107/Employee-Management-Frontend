
export const validateEmployee = (data) => {
  const errors = {};

  // Full Name validation
  if (!data.fullName || data.fullName.trim() === '') {
    errors.fullName = 'Full name is required';
  } else if (data.fullName.length < 3) {
    errors.fullName = 'Full name must be at least 3 characters';
  }

  // Email validation
  if (!data.email || data.email.trim() === '') {
    errors.email = 'Email is required';
  } else if (!isValidEmail(data.email)) {
    errors.email = 'Enter a valid email';
  }

  // Phone validation
  if (!data.phone || data.phone.trim() === '') {
    errors.phone = 'Phone is required';
  } else if (!/^[0-9]+$/.test(data.phone)) {
    errors.phone = 'Phone must contain only numbers';
  } else if (data.phone.length < 10) {
    errors.phone = 'Phone must be at least 10 digits';
  }

  // Department validation
  if (!data.department || data.department.trim() === '') {
    errors.department = 'Department is required';
  }

  // Role validation
  if (!data.role || data.role.trim() === '') {
    errors.role = 'Role is required';
  }

  // Employment Type validation
  if (!data.employmentType || data.employmentType.trim() === '') {
    errors.employmentType = 'Employment type is required';
  }

  // Join Date validation
  if (!data.joinDate || data.joinDate.trim() === '') {
    errors.joinDate = 'Join date is required';
  }

  // Salary validation
if (data.salary && data.salary !== '') {
  const salaryNum = Number(data.salary);
  if (isNaN(salaryNum) || salaryNum <= 0) {  // Use <= 0 to reject 0
    errors.salary = 'Salary must be a positive number';
  }
}

  // Status validation
  if (!data.status || data.status.trim() === '') {
    errors.status = 'Status is required';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors
  };
};

// Email validation 
const isValidEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

// React Hook Form integration
export const employeeSchema = {
  validate: validateEmployee
};
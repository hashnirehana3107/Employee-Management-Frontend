import React, { useState } from 'react';
import EmployeeListScreen from './screens/EmployeeListScreen';
import EmployeeDetailScreen from './screens/EmployeeDetailScreen';
import EmployeeFormScreen from './screens/EmployeeFormScreen';
import './App.css';

function App() {
  const [currentScreen, setCurrentScreen] = useState('list');
  const [selectedEmployeeId, setSelectedEmployeeId] = useState(null);

  const handleViewEmployee = (id) => {
    setSelectedEmployeeId(id);
    setCurrentScreen('detail');
  };

  const handleEditEmployee = (id) => {
    setSelectedEmployeeId(id);
    setCurrentScreen('form');
  };

  const handleAddEmployee = () => {
    setSelectedEmployeeId(null);
    setCurrentScreen('form');
  };

  const handleBackToList = () => {
    setCurrentScreen('list');
    setSelectedEmployeeId(null);
  };


  if (currentScreen === 'detail' && selectedEmployeeId) {
    return (
      <div className="App">
        <EmployeeDetailScreen 
          id={selectedEmployeeId}
          onBack={handleBackToList}
          onEditEmployee={handleEditEmployee}
        />
      </div>
    );
  }

  
  if (currentScreen === 'form') {
    return (
      <div className="App">
        <EmployeeFormScreen 
          id={selectedEmployeeId}
          onBack={handleBackToList}
           onSuccess={handleBackToList} 
        />
      </div>
    );
  }

  // Render list screen (default)
  return (
    <div className="App">
      <EmployeeListScreen 
        onViewEmployee={handleViewEmployee}
        onEditEmployee={handleEditEmployee}
        onAddEmployee={handleAddEmployee}
      />
    </div>
  );
}

export default App;
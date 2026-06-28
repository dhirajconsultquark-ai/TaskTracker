import React, { useState } from 'react';
import { TaskProvider } from './context/TaskContext';
import Navbar from './components/Navbar';
import Dashboard from './components/Dashboard';
import ControlPanel from './components/ControlPanel';
import TaskList from './components/TaskList';
import TaskBoard from './components/TaskBoard';
import TaskForm from './components/TaskForm';
import TaskDetailsModal from './components/TaskDetailsModal';

function AppContent() {
  const [viewMode, setViewMode] = useState('board');
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [taskToEdit, setTaskToEdit] = useState(null);
  const [taskToView, setTaskToView] = useState(null);

  const handleAddTaskClick = () => {
    setTaskToEdit(null);
    setIsFormOpen(true);
  };

  const handleEditTaskClick = (task) => {
    setTaskToView(null); // Close view details if it was open
    setTaskToEdit(task);
    setIsFormOpen(true);
  };

  const handleViewTaskClick = (task) => {
    setTaskToView(task);
  };

  const handleCloseForm = () => {
    setIsFormOpen(false);
    setTaskToEdit(null);
  };

  const handleCloseDetails = () => {
    setTaskToView(null);
  };

  return (
    <div className="app-container">
      {/* Navigation */}
      <Navbar onAddTaskClick={handleAddTaskClick} />

      {/* Main Dashboard Stats */}
      <Dashboard />

      {/* Control Panel (Filters, Search, View Toggles) */}
      <ControlPanel viewMode={viewMode} setViewMode={setViewMode} />

      {/* Tasks View Layout */}
      {viewMode === 'list' ? (
        <TaskList 
          onEditClick={handleEditTaskClick} 
          onViewClick={handleViewTaskClick} 
        />
      ) : (
        <TaskBoard 
          onEditClick={handleEditTaskClick} 
          onViewClick={handleViewTaskClick} 
        />
      )}

      {/* Create / Edit Form Modal */}
      {isFormOpen && (
        <TaskForm 
          taskToEdit={taskToEdit} 
          onClose={handleCloseForm} 
        />
      )}

      {/* View Task Details Modal */}
      {taskToView && (
        <TaskDetailsModal 
          task={taskToView} 
          onClose={handleCloseDetails} 
          onEditClick={handleEditTaskClick}
        />
      )}
    </div>
  );
}

function App() {
  return (
    <TaskProvider>
      <AppContent />
    </TaskProvider>
  );
}

export default App;

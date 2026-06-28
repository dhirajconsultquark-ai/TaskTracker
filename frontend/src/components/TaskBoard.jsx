import React from 'react';
import { useTasks } from '../context/TaskContext';
import TaskCard from './TaskCard';
import { ClipboardList } from 'lucide-react';

const TaskBoard = ({ onEditClick, onViewClick }) => {
  const { tasks, changeTaskStatus, loading } = useTasks();

  const columns = [
    { title: 'To Do', status: 'Todo', colorClass: 'todo' },
    { title: 'In Progress', status: 'In Progress', colorClass: 'progress' },
    { title: 'Completed', status: 'Completed', colorClass: 'completed' }
  ];

  // Drag and Drop handlers
  const handleDragStart = (e, taskId) => {
    e.dataTransfer.setData('text/plain', taskId);
    e.currentTarget.style.opacity = '0.5';
  };

  const handleDragEnd = (e) => {
    e.currentTarget.style.opacity = '1';
  };

  const handleDragOver = (e) => {
    e.preventDefault();
  };

  const handleDrop = async (e, targetStatus) => {
    e.preventDefault();
    const taskId = e.dataTransfer.getData('text/plain');
    if (taskId) {
      await changeTaskStatus(taskId, targetStatus);
    }
  };

  // Filter tasks for each column
  const getColumnTasks = (status) => {
    return tasks.filter(task => task.status === status);
  };

  if (loading && tasks.length === 0) {
    return (
      <div style={{ textAlign: 'center', padding: '40px', color: 'var(--text-secondary)' }}>
        Loading Board...
      </div>
    );
  }

  return (
    <div className="kanban-board">
      {columns.map(col => {
        const columnTasks = getColumnTasks(col.status);
        return (
          <div 
            key={col.status} 
            className="kanban-column"
            onDragOver={handleDragOver}
            onDrop={(e) => handleDrop(e, col.status)}
          >
            {/* Column Header */}
            <div className="kanban-column-header">
              <div className="column-title-wrap">
                <span className={`column-dot ${col.colorClass}`}></span>
                <h3 className="column-title">{col.title}</h3>
              </div>
              <span className="column-count">{columnTasks.length}</span>
            </div>

            {/* Column Cards Wrapper */}
            <div className="kanban-cards-wrapper">
              {columnTasks.length > 0 ? (
                columnTasks.map(task => (
                  <div
                    key={task._id}
                    draggable
                    onDragStart={(e) => handleDragStart(e, task._id)}
                    onDragEnd={handleDragEnd}
                  >
                    <TaskCard 
                      task={task} 
                      onEditClick={onEditClick} 
                      onViewClick={onViewClick} 
                    />
                  </div>
                ))
              ) : (
                <div style={{
                  padding: '24px 12px',
                  textAlign: 'center',
                  color: 'var(--text-muted)',
                  fontSize: '13px',
                  border: '1px dashed var(--border)',
                  borderRadius: 'var(--radius-sm)',
                  backgroundColor: 'var(--bg-secondary)',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: '6px'
                }}>
                  <ClipboardList size={20} />
                  <span>No tasks here</span>
                </div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default TaskBoard;

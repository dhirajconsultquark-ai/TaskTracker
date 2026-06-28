import React from 'react';
import { useTasks } from '../context/TaskContext';
import { Calendar, Edit, Trash2, ChevronRight } from 'lucide-react';

const TaskCard = ({ task, onEditClick, onViewClick }) => {
  const { deleteTask, changeTaskStatus } = useTasks();

  const handleCardClick = () => {
    onViewClick(task);
  };

  const handleEditClick = (e) => {
    e.stopPropagation();
    onEditClick(task);
  };

  const handleDeleteClick = (e) => {
    e.stopPropagation();
    if (window.confirm(`Are you sure you want to delete "${task.title}"?`)) {
      deleteTask(task._id);
    }
  };

  // Subtask calculations
  const totalSubtasks = task.subtasks?.length || 0;
  const completedSubtasks = task.subtasks?.filter(s => s.isCompleted).length || 0;
  const progressPercent = totalSubtasks > 0 ? Math.round((completedSubtasks / totalSubtasks) * 100) : 0;

  // Format date
  const formatDueDate = (dateString) => {
    if (!dateString) return null;
    const date = new Date(dateString);
    return date.toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
  };

  // Overdue check
  const isOverdue = task.dueDate && new Date(task.dueDate) < new Date() && task.status !== 'Completed';

  // Next status transition
  const handleQuickStatusTransition = (e) => {
    e.stopPropagation();
    const nextStatusMap = {
      'Todo': 'In Progress',
      'In Progress': 'Completed',
      'Completed': 'Todo'
    };
    const nextStatus = nextStatusMap[task.status] || 'Todo';
    changeTaskStatus(task._id, nextStatus);
  };

  return (
    <div className="task-card" onClick={handleCardClick}>
      <div className="card-top">
        <div className="task-tag-category">
          <span className="category-tag">{task.category || 'General'}</span>
          <span className={`priority-pill ${task.priority?.toLowerCase()}`}>
            {task.priority}
          </span>
        </div>
        <button 
          className="action-icon-btn" 
          onClick={handleQuickStatusTransition}
          title={`Move to ${task.status === 'Todo' ? 'In Progress' : task.status === 'In Progress' ? 'Completed' : 'Todo'}`}
        >
          <ChevronRight size={16} />
        </button>
      </div>

      <h3 className="task-card-title">{task.title}</h3>
      
      {task.description && (
        <p className="task-card-description">{task.description}</p>
      )}

      {/* Subtasks Progress */}
      {totalSubtasks > 0 && (
        <div className="subtask-progress-wrap">
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span>Checklist</span>
            <span>{completedSubtasks}/{totalSubtasks} ({progressPercent}%)</span>
          </div>
          <div className="progress-bar-bg">
            <div className="progress-bar-fill" style={{ width: `${progressPercent}%` }}></div>
          </div>
        </div>
      )}

      <div className="card-footer">
        {task.dueDate ? (
          <div className={`due-date-display ${isOverdue ? 'overdue' : ''}`} title={isOverdue ? 'Overdue!' : 'Due date'}>
            <Calendar size={14} />
            <span>{formatDueDate(task.dueDate)}</span>
          </div>
        ) : (
          <div></div>
        )}

        <div className="card-actions">
          <button 
            className="action-icon-btn" 
            onClick={handleEditClick}
            title="Edit Task"
          >
            <Edit size={14} />
          </button>
          <button 
            className="action-icon-btn delete-hover" 
            onClick={handleDeleteClick}
            title="Delete Task"
          >
            <Trash2 size={14} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default TaskCard;

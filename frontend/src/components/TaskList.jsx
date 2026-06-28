import React from 'react';
import { useTasks } from '../context/TaskContext';
import { Check, Edit, Trash2, Calendar, Folder, ClipboardList } from 'lucide-react';

const TaskList = ({ onEditClick, onViewClick }) => {
  const { tasks, loading, changeTaskStatus, deleteTask } = useTasks();

  const handleToggleComplete = (e, task) => {
    e.stopPropagation();
    const newStatus = task.status === 'Completed' ? 'Todo' : 'Completed';
    changeTaskStatus(task._id, newStatus);
  };

  const handleDelete = (e, task) => {
    e.stopPropagation();
    if (window.confirm(`Are you sure you want to delete "${task.title}"?`)) {
      deleteTask(task._id);
    }
  };

  const handleEdit = (e, task) => {
    e.stopPropagation();
    onEditClick(task);
  };

  const formatDate = (dateString) => {
    if (!dateString) return '--';
    const date = new Date(dateString);
    return date.toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' });
  };

  const isOverdue = (task) => {
    return task.dueDate && new Date(task.dueDate) < new Date() && task.status !== 'Completed';
  };

  if (loading && tasks.length === 0) {
    return (
      <div className="list-view-container" style={{ padding: '40px', textAlign: 'center' }}>
        <p style={{ color: 'var(--text-secondary)' }}>Loading tasks...</p>
      </div>
    );
  }

  if (tasks.length === 0) {
    return (
      <div className="empty-state">
        <ClipboardList className="empty-icon" />
        <h3 className="empty-title">No tasks found</h3>
        <p className="empty-desc">Get started by creating a new task or resetting your filters.</p>
      </div>
    );
  }

  return (
    <div className="list-view-container">
      {/* Header Row */}
      <div className="list-header-row">
        <div>Task Title</div>
        <div>Status</div>
        <div>Priority</div>
        <div>Due Date</div>
        <div style={{ textAlign: 'right' }}>Actions</div>
      </div>

      {/* Task Rows */}
      {tasks.map(task => (
        <div 
          key={task._id} 
          className="list-item"
          onClick={() => onViewClick(task)}
          style={{ cursor: 'pointer' }}
        >
          {/* Title & Checkbox */}
          <div className="list-title-block">
            <div className="checkbox-wrap" onClick={(e) => handleToggleComplete(e, task)}>
              <div className={`custom-checkbox ${task.status === 'Completed' ? 'checked' : ''}`}>
                {task.status === 'Completed' && <Check size={14} />}
              </div>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <span className={`list-title-text ${task.status === 'Completed' ? 'completed' : ''}`}>
                {task.title}
              </span>
              <span style={{ fontSize: '11px', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '4px', marginTop: '2px' }}>
                <Folder size={10} />
                {task.category || 'General'}
              </span>
            </div>
          </div>

          {/* Status Badge */}
          <div>
            <span className={`status-badge ${task.status === 'Todo' ? 'todo' : task.status === 'In Progress' ? 'progress' : 'completed'}`}>
              {task.status}
            </span>
          </div>

          {/* Priority Pill */}
          <div>
            <span className={`priority-pill ${task.priority?.toLowerCase()}`}>
              {task.priority}
            </span>
          </div>

          {/* Due Date */}
          <div className={isOverdue(task) ? 'overdue' : ''} style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '13px', color: isOverdue(task) ? 'var(--priority-high)' : 'var(--text-secondary)', fontWeight: isOverdue(task) ? '600' : 'normal' }}>
            <Calendar size={14} />
            <span>{formatDate(task.dueDate)}</span>
          </div>

          {/* Actions */}
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px' }}>
            <button 
              className="action-icon-btn" 
              onClick={(e) => handleEdit(e, task)}
              title="Edit Task"
            >
              <Edit size={16} />
            </button>
            <button 
              className="action-icon-btn delete-hover" 
              onClick={(e) => handleDelete(e, task)}
              title="Delete Task"
            >
              <Trash2 size={16} />
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default TaskList;

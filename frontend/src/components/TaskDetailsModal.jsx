import React from 'react';
import { useTasks } from '../context/TaskContext';
import { X, Calendar, Folder, Edit, CheckSquare, Clock } from 'lucide-react';

const TaskDetailsModal = ({ task, onClose, onEditClick }) => {
  const { toggleSubtask } = useTasks();

  const handleEditClick = () => {
    onEditClick(task);
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'No due date';
    const date = new Date(dateString);
    return date.toLocaleDateString(undefined, { 
      weekday: 'long', 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  };

  const formatTime = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit' });
  };

  const isOverdue = task.dueDate && new Date(task.dueDate) < new Date() && task.status !== 'Completed';

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div className="modal-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span className={`status-badge ${task.status === 'Todo' ? 'todo' : task.status === 'In Progress' ? 'progress' : 'completed'}`}>
              {task.status}
            </span>
            <span className={`priority-pill ${task.priority?.toLowerCase()}`}>
              {task.priority} Priority
            </span>
          </div>
          <button className="modal-close-btn" onClick={onClose}>
            <X size={20} />
          </button>
        </div>

        {/* Modal Body */}
        <div className="modal-body detail-grid">
          {/* Title */}
          <div>
            <h2 style={{ fontSize: '24px', fontWeight: 800, color: 'var(--text-primary)', marginBottom: '8px' }}>
              {task.title}
            </h2>
            <div style={{ display: 'flex', gap: '16px', color: 'var(--text-muted)', fontSize: '13px' }}>
              <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                <Folder size={14} />
                {task.category || 'General'}
              </span>
              <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                <Clock size={14} />
                Created {new Date(task.createdAt).toLocaleDateString()}
              </span>
            </div>
          </div>

          {/* Description */}
          {task.description && (
            <div>
              <h4 className="detail-section-title">Description</h4>
              <p className="description-text">{task.description}</p>
            </div>
          )}

          {/* Metadata Grid */}
          <div>
            <h4 className="detail-section-title">Dates & Planning</h4>
            <div className="detail-metadata-badges">
              <div className="meta-item">
                <span className="meta-label">Due Date</span>
                <span style={{ 
                  fontSize: '14px', 
                  color: isOverdue ? 'var(--priority-high)' : 'var(--text-primary)',
                  fontWeight: isOverdue ? '600' : 'normal',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px'
                }}>
                  <Calendar size={16} />
                  {formatDate(task.dueDate)}
                  {isOverdue && <span style={{ fontSize: '11px', textTransform: 'uppercase', background: 'var(--priority-high-bg)', color: 'var(--priority-high)', padding: '2px 6px', borderRadius: '4px', fontWeight: 'bold' }}>Overdue</span>}
                </span>
              </div>
            </div>
          </div>

          {/* Checklist */}
          {task.subtasks && task.subtasks.length > 0 && (
            <div>
              <h4 className="detail-section-title">Subtasks Checklist</h4>
              <div className="checklist-items-list">
                {task.subtasks.map(sub => (
                  <div 
                    key={sub._id} 
                    className="checklist-item"
                    onClick={() => toggleSubtask(task._id, sub._id)}
                  >
                    <div className={`custom-checkbox ${sub.isCompleted ? 'checked' : ''}`}>
                      {sub.isCompleted && <CheckSquare size={14} />}
                    </div>
                    <span className={`checklist-text ${sub.isCompleted ? 'completed' : ''}`}>
                      {sub.title}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Activity Log */}
          {task.activityLog && task.activityLog.length > 0 && (
            <div>
              <h4 className="detail-section-title">Activity Log</h4>
              <div className="activity-logs-list">
                {task.activityLog.slice().reverse().map((log, index) => (
                  <div key={index} className="log-item">
                    <span>{log.action}</span>
                    <span className="log-time">
                      {new Date(log.timestamp).toLocaleDateString()} {formatTime(log.timestamp)}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Form Actions */}
          <div className="form-actions" style={{ borderTop: '1px solid var(--border)', paddingTop: '20px' }}>
            <button className="secondary-btn" onClick={onClose}>
              Close
            </button>
            <button className="primary-btn" onClick={handleEditClick}>
              <Edit size={16} />
              <span>Edit Task</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TaskDetailsModal;

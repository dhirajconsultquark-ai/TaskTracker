import React, { useState, useEffect } from 'react';
import { useTasks } from '../context/TaskContext';
import { X, Plus, Trash2 } from 'lucide-react';

const TaskForm = ({ taskToEdit, onClose }) => {
  const { createTask, updateTask } = useTasks();
  
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('General');
  const [priority, setPriority] = useState('Medium');
  const [status, setStatus] = useState('Todo');
  const [dueDate, setDueDate] = useState('');
  
  // Subtasks list inside the form
  const [subtasks, setSubtasks] = useState([]);
  const [newSubtaskTitle, setNewSubtaskTitle] = useState('');

  // If editing, load the task details
  useEffect(() => {
    if (taskToEdit) {
      setTitle(taskToEdit.title || '');
      setDescription(taskToEdit.description || '');
      setCategory(taskToEdit.category || 'General');
      setPriority(taskToEdit.priority || 'Medium');
      setStatus(taskToEdit.status || 'Todo');
      
      if (taskToEdit.dueDate) {
        // Format to YYYY-MM-DD for date input
        const date = new Date(taskToEdit.dueDate);
        const yyyy = date.getFullYear();
        const mm = String(date.getMonth() + 1).padStart(2, '0');
        const dd = String(date.getDate()).padStart(2, '0');
        setDueDate(`${yyyy}-${mm}-${dd}`);
      } else {
        setDueDate('');
      }

      setSubtasks(taskToEdit.subtasks || []);
    }
  }, [taskToEdit]);

  const handleAddSubtask = (e) => {
    e.preventDefault();
    if (!newSubtaskTitle.trim()) return;

    setSubtasks([
      ...subtasks,
      { title: newSubtaskTitle.trim(), isCompleted: false }
    ]);
    setNewSubtaskTitle('');
  };

  const handleRemoveSubtask = (index) => {
    setSubtasks(subtasks.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title.trim()) return;

    const taskData = {
      title: title.trim(),
      description: description.trim(),
      category: category.trim() || 'General',
      priority,
      status,
      dueDate: dueDate ? new Date(dueDate) : null,
      subtasks
    };

    let success = false;
    if (taskToEdit) {
      success = await updateTask(taskToEdit._id, taskData);
    } else {
      success = await createTask(taskData);
    }

    if (success) {
      onClose();
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div className="modal-header">
          <h2 className="modal-title">{taskToEdit ? 'Edit Task' : 'Create Task'}</h2>
          <button className="modal-close-btn" onClick={onClose}>
            <X size={20} />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="modal-body">
          {/* Title */}
          <div className="form-group">
            <label className="form-label">Task Title *</label>
            <input
              type="text"
              className="form-input"
              required
              placeholder="e.g. Design homepage mockup"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </div>

          {/* Description */}
          <div className="form-group">
            <label className="form-label">Description</label>
            <textarea
              className="form-input"
              placeholder="Provide a detailed description of the task..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>

          {/* Category & Due Date Row */}
          <div className="form-row-2">
            <div className="form-group">
              <label className="form-label">Category</label>
              <input
                type="text"
                className="form-input"
                placeholder="e.g. Design, Frontend, Personal"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
              />
            </div>
            <div className="form-group">
              <label className="form-label">Due Date</label>
              <input
                type="date"
                className="form-input"
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
              />
            </div>
          </div>

          {/* Status & Priority Row */}
          <div className="form-row-2">
            <div className="form-group">
              <label className="form-label">Status</label>
              <select
                className="form-input select-input"
                value={status}
                onChange={(e) => setStatus(e.target.value)}
              >
                <option value="Todo">To Do</option>
                <option value="In Progress">In Progress</option>
                <option value="Completed">Completed</option>
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Priority</label>
              <select
                className="form-input select-input"
                value={priority}
                onChange={(e) => setPriority(e.target.value)}
              >
                <option value="Low">Low</option>
                <option value="Medium">Medium</option>
                <option value="High">High</option>
              </select>
            </div>
          </div>

          {/* Subtasks Checklist Builder */}
          <div className="subtasks-builder-section">
            <h4 className="builder-title">Checklist / Subtasks</h4>
            <div className="subtask-add-row">
              <input
                type="text"
                className="form-input"
                style={{ flex: 1 }}
                placeholder="Add checklist item..."
                value={newSubtaskTitle}
                onChange={(e) => setNewSubtaskTitle(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    handleAddSubtask(e);
                  }
                }}
              />
              <button 
                type="button" 
                className="secondary-btn" 
                style={{ padding: '12px' }}
                onClick={handleAddSubtask}
              >
                <Plus size={16} />
              </button>
            </div>

            <div className="subtask-build-list">
              {subtasks.map((sub, index) => (
                <div key={index} className="builder-item">
                  <span>{sub.title}</span>
                  <button
                    type="button"
                    className="action-icon-btn delete-hover"
                    onClick={() => handleRemoveSubtask(index)}
                    title="Remove item"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              ))}
              {subtasks.length === 0 && (
                <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
                  No subtasks added yet.
                </span>
              )}
            </div>
          </div>

          {/* Submit Actions */}
          <div className="form-actions">
            <button type="button" className="secondary-btn" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="primary-btn">
              {taskToEdit ? 'Save Changes' : 'Create Task'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default TaskForm;

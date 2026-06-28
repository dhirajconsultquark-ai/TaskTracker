import mongoose from 'mongoose';

const subtaskSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true
  },
  isCompleted: {
    type: Boolean,
    default: false
  }
});

const activityLogSchema = new mongoose.Schema({
  action: {
    type: String,
    required: true
  },
  timestamp: {
    type: Date,
    default: Date.now
  }
});

const taskSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Please add a task title'],
    trim: true,
    maxlength: [100, 'Title cannot be more than 100 characters']
  },
  description: {
    type: String,
    trim: true,
    maxlength: [1000, 'Description cannot be more than 1000 characters']
  },
  status: {
    type: String,
    enum: ['Todo', 'In Progress', 'Completed'],
    default: 'Todo'
  },
  priority: {
    type: String,
    enum: ['Low', 'Medium', 'High'],
    default: 'Medium'
  },
  dueDate: {
    type: Date
  },
  category: {
    type: String,
    default: 'General',
    trim: true
  },
  subtasks: [subtaskSchema],
  activityLog: [activityLogSchema]
}, {
  timestamps: true
});

// Automatically add initial activity log on save
taskSchema.pre('save', function (next) {
  if (this.isNew) {
    this.activityLog.push({ action: 'Task created' });
  }
  next();
});

const Task = mongoose.model('Task', taskSchema);

export default Task;

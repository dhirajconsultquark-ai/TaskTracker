import express from 'express';
import Task from '../models/Task.js';

const router = express.Router();

// @desc    Get dashboard statistics summary
// @route   GET /api/tasks/stats/summary
router.get('/stats/summary', async (req, res) => {
  try {
    const today = new Date();
    
    // Total count
    const total = await Task.countDocuments();
    
    // Status counts
    const todo = await Task.countDocuments({ status: 'Todo' });
    const inProgress = await Task.countDocuments({ status: 'In Progress' });
    const completed = await Task.countDocuments({ status: 'Completed' });
    
    // Overdue tasks
    const overdue = await Task.countDocuments({
      status: { $ne: 'Completed' },
      dueDate: { $lt: today }
    });
    
    // Priority counts
    const lowPriority = await Task.countDocuments({ priority: 'Low' });
    const mediumPriority = await Task.countDocuments({ priority: 'Medium' });
    const highPriority = await Task.countDocuments({ priority: 'High' });
    
    // Category distribution
    const categoriesList = await Task.aggregate([
      { $group: { _id: '$category', count: { $sum: 1 } } },
      { $sort: { count: -1 } }
    ]);
    
    // Completion rate progress (percentage of completed tasks)
    const completionRate = total > 0 ? Math.round((completed / total) * 100) : 0;

    res.json({
      total,
      statusCounts: { todo, inProgress, completed },
      priorityCounts: { low: lowPriority, medium: mediumPriority, high: highPriority },
      overdue,
      categoriesList,
      completionRate
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error retrieving statistics', error: error.message });
  }
});

// @desc    Get all tasks with filtering, search, and sorting
// @route   GET /api/tasks
router.get('/', async (req, res) => {
  try {
    const { status, priority, category, search, sortBy } = req.query;
    let query = {};

    // Apply filters
    if (status) query.status = status;
    if (priority) query.priority = priority;
    if (category) query.category = category;
    
    // Title/Description Search
    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } }
      ];
    }

    // Determine sorting
    let sortOptions = { createdAt: -1 }; // Default: Newest first
    if (sortBy === 'dueDate') {
      sortOptions = { dueDate: 1 };
    } else if (sortBy === 'priority') {
      // Custom priority sort can be approximated or handled manually, but let's sort by priority descending
      sortOptions = { priority: 1 }; // High/Medium/Low sort order
    } else if (sortBy === 'oldest') {
      sortOptions = { createdAt: 1 };
    }

    const tasks = await Task.find(query).sort(sortOptions);
    res.json(tasks);
  } catch (error) {
    res.status(500).json({ message: 'Server error retrieving tasks', error: error.message });
  }
});

// @desc    Get single task
// @route   GET /api/tasks/:id
router.get('/:id', async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);
    if (!task) {
      return res.status(404).json({ message: 'Task not found' });
    }
    res.json(task);
  } catch (error) {
    res.status(500).json({ message: 'Server error retrieving task', error: error.message });
  }
});

// @desc    Create a task
// @route   POST /api/tasks
router.post('/', async (req, res) => {
  try {
    const { title, description, status, priority, dueDate, category, subtasks } = req.body;
    
    const newTask = new Task({
      title,
      description,
      status,
      priority,
      dueDate,
      category: category || 'General',
      subtasks: subtasks || []
    });

    const savedTask = await newTask.save();
    res.status(201).json(savedTask);
  } catch (error) {
    res.status(400).json({ message: 'Error creating task', error: error.message });
  }
});

// @desc    Update a task
// @route   PUT /api/tasks/:id
router.put('/:id', async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);
    if (!task) {
      return res.status(404).json({ message: 'Task not found' });
    }

    const { title, description, status, priority, dueDate, category, subtasks } = req.body;
    
    // Create activity logs for major changes
    let logs = [];
    
    if (status && status !== task.status) {
      logs.push(`Status changed from '${task.status}' to '${status}'`);
    }
    if (priority && priority !== task.priority) {
      logs.push(`Priority changed from '${task.priority}' to '${priority}'`);
    }
    if (title && title !== task.title) {
      logs.push(`Title updated to '${title}'`);
    }

    // Apply fields
    if (title !== undefined) task.title = title;
    if (description !== undefined) task.description = description;
    if (status !== undefined) task.status = status;
    if (priority !== undefined) task.priority = priority;
    if (dueDate !== undefined) task.dueDate = dueDate;
    if (category !== undefined) task.category = category;
    if (subtasks !== undefined) task.subtasks = subtasks;

    // Push new logs to task activity log
    logs.forEach(log => {
      task.activityLog.push({ action: log });
    });

    const updatedTask = await task.save();
    res.json(updatedTask);
  } catch (error) {
    res.status(400).json({ message: 'Error updating task', error: error.message });
  }
});

// @desc    Delete a task
// @route   DELETE /api/tasks/:id
router.delete('/:id', async (req, res) => {
  try {
    const result = await Task.findByIdAndDelete(req.params.id);
    if (!result) {
      return res.status(404).json({ message: 'Task not found' });
    }
    res.json({ message: 'Task deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error deleting task', error: error.message });
  }
});

export default router;

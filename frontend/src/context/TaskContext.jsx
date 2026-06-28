import React, { createContext, useState, useEffect, useContext, useCallback } from 'react';

const TaskContext = createContext();

const API_BASE_URL = 'http://localhost:5000/api/tasks';

export const TaskProvider = ({ children }) => {
  const [tasks, setTasks] = useState([]);
  const [stats, setStats] = useState({
    total: 0,
    statusCounts: { todo: 0, inProgress: 0, completed: 0 },
    priorityCounts: { low: 0, medium: 0, high: 0 },
    overdue: 0,
    categoriesList: [],
    completionRate: 0
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Filters and sorting
  const [filterStatus, setFilterStatus] = useState('All');
  const [filterPriority, setFilterPriority] = useState('All');
  const [filterCategory, setFilterCategory] = useState('All');
  const [sortBy, setSortBy] = useState('newest');
  const [searchTerm, setSearchTerm] = useState('');
  
  // Available distinct categories list
  const [categories, setCategories] = useState(['General']);

  // Fetch stats from backend
  const fetchStats = useCallback(async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/stats/summary`);
      if (!response.ok) throw new Error('Failed to fetch statistics');
      const data = await response.json();
      setStats(data);
    } catch (err) {
      console.error('Error fetching stats:', err);
    }
  }, []);

  // Fetch tasks with query filters
  const fetchTasks = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const params = new URLSearchParams();
      if (filterStatus !== 'All') params.append('status', filterStatus);
      if (filterPriority !== 'All') params.append('priority', filterPriority);
      if (filterCategory !== 'All') params.append('category', filterCategory);
      if (searchTerm) params.append('search', searchTerm);
      params.append('sortBy', sortBy);

      const response = await fetch(`${API_BASE_URL}?${params.toString()}`);
      if (!response.ok) throw new Error('Failed to fetch tasks');
      const data = await response.json();
      setTasks(data);

      // Extract unique categories from tasks to keep filter list up to date
      const uniqueCats = ['All', ...new Set(data.map(task => task.category || 'General'))];
      setCategories(uniqueCats);
    } catch (err) {
      setError(err.message);
      console.error('Error fetching tasks:', err);
    } finally {
      setLoading(false);
    }
  }, [filterStatus, filterPriority, filterCategory, sortBy, searchTerm]);

  // Trigger task fetch whenever filters or sort options change
  useEffect(() => {
    fetchTasks();
    fetchStats();
  }, [fetchTasks, fetchStats]);

  // Create new task
  const createTask = async (taskData) => {
    try {
      const response = await fetch(API_BASE_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(taskData)
      });
      if (!response.ok) throw new Error('Failed to create task');
      
      await fetchTasks();
      await fetchStats();
      return true;
    } catch (err) {
      console.error('Error creating task:', err);
      return false;
    }
  };

  // Update a task
  const updateTask = async (id, taskData) => {
    try {
      const response = await fetch(`${API_BASE_URL}/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(taskData)
      });
      if (!response.ok) throw new Error('Failed to update task');
      
      await fetchTasks();
      await fetchStats();
      return true;
    } catch (err) {
      console.error('Error updating task:', err);
      return false;
    }
  };

  // Change task status (Quick transition for Board or List)
  const changeTaskStatus = async (id, newStatus) => {
    return await updateTask(id, { status: newStatus });
  };

  // Toggle Subtask Completion
  const toggleSubtask = async (taskId, subtaskId) => {
    const task = tasks.find(t => t._id === taskId);
    if (!task) return;

    const updatedSubtasks = task.subtasks.map(sub => 
      sub._id === subtaskId ? { ...sub, isCompleted: !sub.isCompleted } : sub
    );

    // If all subtasks are completed, ask or automatically set task to Completed? Or just update subtasks.
    // Let's just update the subtasks list on the task.
    return await updateTask(taskId, { subtasks: updatedSubtasks });
  };

  // Delete a task
  const deleteTask = async (id) => {
    try {
      const response = await fetch(`${API_BASE_URL}/${id}`, {
        method: 'DELETE'
      });
      if (!response.ok) throw new Error('Failed to delete task');
      
      await fetchTasks();
      await fetchStats();
      return true;
    } catch (err) {
      console.error('Error deleting task:', err);
      return false;
    }
  };

  return (
    <TaskContext.Provider
      value={{
        tasks,
        stats,
        loading,
        error,
        categories,
        filterStatus,
        setFilterStatus,
        filterPriority,
        setFilterPriority,
        filterCategory,
        setFilterCategory,
        sortBy,
        setSortBy,
        searchTerm,
        setSearchTerm,
        fetchTasks,
        fetchStats,
        createTask,
        updateTask,
        changeTaskStatus,
        toggleSubtask,
        deleteTask
      }}
    >
      {children}
    </TaskContext.Provider>
  );
};

export const useTasks = () => {
  const context = useContext(TaskContext);
  if (!context) {
    throw new Error('useTasks must be used within a TaskProvider');
  }
  return context;
};

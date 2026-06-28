import React from 'react';
import { useTasks } from '../context/TaskContext';
import { Layers, ListTodo, PlayCircle, CheckCircle2, AlertTriangle } from 'lucide-react';

const Dashboard = () => {
  const { stats, loading } = useTasks();

  if (loading && stats.total === 0) {
    return (
      <div className="dashboard-grid">
        {[1, 2, 3, 4, 5].map(i => (
          <div key={i} className="stat-card" style={{ opacity: 0.6 }}>
            <div className="stat-icon general">...</div>
            <div className="stat-info">
              <span className="stat-value">--</span>
              <span className="stat-label">Loading...</span>
            </div>
          </div>
        ))}
      </div>
    );
  }

  const { total, statusCounts, overdue, completionRate } = stats;

  return (
    <div className="dashboard-grid">
      {/* Total Tasks Card */}
      <div className="stat-card">
        <div className="stat-icon general">
          <Layers size={24} />
        </div>
        <div className="stat-info">
          <span className="stat-value">{total}</span>
          <span className="stat-label">Total Tasks</span>
        </div>
      </div>

      {/* Todo Tasks Card */}
      <div className="stat-card todo">
        <div className="stat-icon todo">
          <ListTodo size={24} />
        </div>
        <div className="stat-info">
          <span className="stat-value">{statusCounts.todo}</span>
          <span className="stat-label">To Do</span>
        </div>
      </div>

      {/* In Progress Tasks Card */}
      <div className="stat-card progress">
        <div className="stat-icon progress">
          <PlayCircle size={24} />
        </div>
        <div className="stat-info">
          <span className="stat-value">{statusCounts.inProgress}</span>
          <span className="stat-label">In Progress</span>
        </div>
      </div>

      {/* Completed Tasks Card */}
      <div className="stat-card completed">
        <div className="stat-icon completed">
          <CheckCircle2 size={24} />
        </div>
        <div className="stat-info">
          <span className="stat-value">{statusCounts.completed} ({completionRate}%)</span>
          <span className="stat-label">Completed</span>
        </div>
      </div>

      {/* Overdue Tasks Card */}
      <div className="stat-card overdue">
        <div className="stat-icon overdue">
          <AlertTriangle size={24} />
        </div>
        <div className="stat-info">
          <span className="stat-value">{overdue}</span>
          <span className="stat-label">Overdue</span>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

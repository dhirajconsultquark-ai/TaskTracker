import React from 'react';
import { useTasks } from '../context/TaskContext';
import { Search, List, Kanban } from 'lucide-react';

const ControlPanel = ({ viewMode, setViewMode }) => {
  const {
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
    categories
  } = useTasks();

  return (
    <div className="control-panel">
      <div className="search-filter-row">
        {/* Search */}
        <div className="search-wrapper">
          <Search size={18} className="search-icon" />
          <input
            type="text"
            className="search-input"
            placeholder="Search tasks by title or description..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        {/* Category Filter */}
        <select
          className="select-input"
          value={filterCategory}
          onChange={(e) => setFilterCategory(e.target.value)}
          title="Filter by category"
        >
          <option value="All">All Categories</option>
          {categories
            .filter(cat => cat !== 'All')
            .map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))
          }
        </select>

        {/* Priority Filter */}
        <select
          className="select-input"
          value={filterPriority}
          onChange={(e) => setFilterPriority(e.target.value)}
          title="Filter by priority"
        >
          <option value="All">All Priorities</option>
          <option value="Low">Low Priority</option>
          <option value="Medium">Medium Priority</option>
          <option value="High">High Priority</option>
        </select>

        {/* Status Filter (Only useful in List View, but hidden or styled appropriately) */}
        {viewMode === 'list' && (
          <select
            className="select-input"
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            title="Filter by status"
          >
            <option value="All">All Statuses</option>
            <option value="Todo">To Do</option>
            <option value="In Progress">In Progress</option>
            <option value="Completed">Completed</option>
          </select>
        )}

        {/* Sort By */}
        <select
          className="select-input"
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          title="Sort tasks"
        >
          <option value="newest">Newest First</option>
          <option value="oldest">Oldest First</option>
          <option value="dueDate">Due Date</option>
        </select>

        {/* View Toggle */}
        <div className="view-toggle-group">
          <button
            className={`view-btn ${viewMode === 'list' ? 'active' : ''}`}
            onClick={() => setViewMode('list')}
            title="List View"
          >
            <List size={16} />
            <span>List</span>
          </button>
          <button
            className={`view-btn ${viewMode === 'board' ? 'active' : ''}`}
            onClick={() => setViewMode('board')}
            title="Kanban Board"
          >
            <Kanban size={16} />
            <span>Board</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default ControlPanel;

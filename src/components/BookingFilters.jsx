import React from 'react';
import { Search, Grid, List, ArrowUpDown } from 'lucide-react';

const BookingFilters = ({
  filter = 'all',
  setFilter,
  searchQuery = '',
  setSearchQuery,
  sortBy = 'date-asc',
  setSortBy,
  viewMode = 'grid',
  setViewMode,
}) => {
  const statuses = [
    { value: 'all', label: 'All Bookings' },
    { value: 'confirmed', label: 'Confirmed' },
    { value: 'pending', label: 'Pending' },
    { value: 'cancelled', label: 'Cancelled' },
  ];

  return (
    <div className="filters-container">
      {/* Search Input */}
      <div className="search-wrapper">
        <Search className="search-icon" size={18} />
        <input
          type="text"
          className="search-input"
          placeholder="Search by client or session type..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
        {searchQuery && (
          <button 
            className="clear-search-btn"
            onClick={() => setSearchQuery('')}
            aria-label="Clear search"
          >
            &times;
          </button>
        )}
      </div>

      {/* Filter and Controls Row */}
      <div className="controls-row">
        {/* Status Tabs */}
        <div className="status-tabs" role="tablist">
          {statuses.map((status) => (
            <button
              key={status.value}
              role="tab"
              aria-selected={filter === status.value}
              className={`status-tab-btn ${filter === status.value ? 'active' : ''}`}
              onClick={() => setFilter(status.value)}
            >
              {status.label}
            </button>
          ))}
        </div>

        {/* Sort and View Toggle */}
        <div className="action-buttons-group">
          {/* Sort Select */}
          <div className="sort-wrapper">
            <ArrowUpDown size={16} className="sort-icon-decor" />
            <select
              className="sort-select"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              aria-label="Sort bookings"
            >
              <option value="date-asc">Date: Earliest First</option>
              <option value="date-desc">Date: Latest First</option>
            </select>
          </div>

          {/* View Toggles */}
          <div className="view-toggle-group">
            <button
              className={`view-toggle-btn ${viewMode === 'grid' ? 'active' : ''}`}
              onClick={() => setViewMode('grid')}
              title="Card Grid View"
              aria-label="Grid view"
            >
              <Grid size={18} />
            </button>
            <button
              className={`view-toggle-btn ${viewMode === 'table' ? 'active' : ''}`}
              onClick={() => setViewMode('table')}
              title="Table List View"
              aria-label="Table view"
            >
              <List size={18} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookingFilters;

import React from 'react';
import BookingCard from './BookingCard';
import { SearchX, Trash2, ArrowRightLeft, Calendar, Video, User } from 'lucide-react';

const BookingList = ({ 
  bookings = [], 
  viewMode = 'grid', 
  onDelete, 
  onStatusChange,
  onResetFilters 
}) => {
  if (bookings.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-state-icon">
          <SearchX size={48} />
        </div>
        <h3 className="empty-state-title">No Bookings Found</h3>
        <p className="empty-state-text">
          We couldn't find any bookings matching your current filter or search criteria.
        </p>
        {onResetFilters && (
          <button 
            className="empty-state-btn"
            onClick={onResetFilters}
          >
            Clear Search & Filters
          </button>
        )}
      </div>
    );
  }

  // Format date to a readable form (e.g. "Jul 2, 2026")
  const formatDate = (dateStr) => {
    try {
      const options = { year: 'numeric', month: 'short', day: 'numeric' };
      const dateObj = new Date(dateStr.replace(/-/g, '/'));
      return dateObj.toLocaleDateString('en-US', options);
    } catch (e) {
      return dateStr;
    }
  };

  if (viewMode === 'table') {
    return (
      <div className="table-responsive-container">
        <table className="bookings-table">
          <thead>
            <tr>
              <th scope="col">Client Name</th>
              <th scope="col">Session Type</th>
              <th scope="col">Date</th>
              <th scope="col">Status</th>
              <th scope="col" className="text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {bookings.map((booking) => (
              <tr key={booking.id} className="table-row-animate">
                <td>
                  <div className="table-cell-client">
                    <User size={16} className="table-cell-icon" />
                    <span>{booking.clientName}</span>
                  </div>
                </td>
                <td>
                  <div className="table-cell-session">
                    <Video size={14} className="table-cell-icon" />
                    <span>{booking.sessionType}</span>
                  </div>
                </td>
                <td>
                  <div className="table-cell-date">
                    <Calendar size={14} className="table-cell-icon" />
                    <span>{formatDate(booking.date)}</span>
                  </div>
                </td>
                <td>
                  <span className={`status-badge badge-${booking.status}`}>
                    <span>{booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}</span>
                  </span>
                </td>
                <td>
                  <div className="table-actions text-right">
                    <button
                      className="table-action-btn status-cycle-btn"
                      onClick={() => onStatusChange(booking.id)}
                      title="Cycle Booking Status"
                      aria-label={`Cycle status for ${booking.clientName}`}
                    >
                      <ArrowRightLeft size={14} />
                    </button>
                    <button
                      className="table-action-btn delete-btn"
                      onClick={() => onDelete(booking.id)}
                      title="Delete Booking"
                      aria-label={`Delete booking for ${booking.clientName}`}
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }

  // Grid View
  return (
    <div className="bookings-grid">
      {bookings.map((booking) => (
        <BookingCard
          key={booking.id}
          booking={booking}
          onDelete={onDelete}
          onStatusChange={onStatusChange}
        />
      ))}
    </div>
  );
};

export default BookingList;

import React from 'react';
import { Calendar, User, Video, CheckCircle2, Clock, XCircle, Trash2, ArrowRightLeft } from 'lucide-react';

const BookingCard = ({ booking, onDelete, onStatusChange }) => {
  const { id, clientName, sessionType, date, status } = booking;

  // Format date to a readable form (e.g. "Jul 2, 2026")
  const formatDate = (dateStr) => {
    try {
      const options = { year: 'numeric', month: 'short', day: 'numeric' };
      // Replace dashes with slashes to prevent time-zone offsets from shifting the day
      const dateObj = new Date(dateStr.replace(/-/g, '/'));
      return dateObj.toLocaleDateString('en-US', options);
    } catch (e) {
      return dateStr;
    }
  };

  const getStatusIcon = (statusStr) => {
    switch (statusStr) {
      case 'confirmed':
        return <CheckCircle2 size={14} />;
      case 'pending':
        return <Clock size={14} />;
      case 'cancelled':
        return <XCircle size={14} />;
      default:
        return null;
    }
  };

  return (
    <div className={`booking-card status-border-${status}`}>
      <div className="booking-card-header">
        <span className={`status-badge badge-${status}`}>
          {getStatusIcon(status)}
          <span>{status.charAt(0).toUpperCase() + status.slice(1)}</span>
        </span>
        
        <div className="card-actions">
          <button
            className="card-action-btn status-cycle-btn"
            onClick={() => onStatusChange(id)}
            title="Cycle Booking Status"
            aria-label={`Cycle status for ${clientName}'s booking`}
          >
            <ArrowRightLeft size={14} />
          </button>
          <button
            className="card-action-btn delete-btn"
            onClick={() => onDelete(id)}
            title="Delete Booking"
            aria-label={`Delete ${clientName}'s booking`}
          >
            <Trash2 size={14} />
          </button>
        </div>
      </div>

      <div className="booking-card-body">
        <h3 className="client-name">
          <User size={16} className="card-body-icon" />
          {clientName}
        </h3>
        
        <div className="booking-detail">
          <Video size={14} className="card-detail-icon" />
          <span>{sessionType}</span>
        </div>

        <div className="booking-detail">
          <Calendar size={14} className="card-detail-icon" />
          <span>{formatDate(date)}</span>
        </div>
      </div>
    </div>
  );
};

export default BookingCard;

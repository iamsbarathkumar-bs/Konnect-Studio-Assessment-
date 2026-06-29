import React from 'react';
import { Calendar, CheckCircle2, Clock, XCircle } from 'lucide-react';

const StatsGrid = ({ bookings = [] }) => {
  const total = bookings.length;
  const confirmed = bookings.filter(b => b.status === 'confirmed').length;
  const pending = bookings.filter(b => b.status === 'pending').length;
  const cancelled = bookings.filter(b => b.status === 'cancelled').length;

  const stats = [
    {
      label: 'Total Bookings',
      value: total,
      icon: <Calendar className="stat-icon-svg" size={24} />,
      colorClass: 'stat-total',
    },
    {
      label: 'Confirmed Sessions',
      value: confirmed,
      icon: <CheckCircle2 className="stat-icon-svg" size={24} />,
      colorClass: 'stat-confirmed',
    },
    {
      label: 'Pending Approval',
      value: pending,
      icon: <Clock className="stat-icon-svg" size={24} />,
      colorClass: 'stat-pending',
    },
    {
      label: 'Cancelled Sessions',
      value: cancelled,
      icon: <XCircle className="stat-icon-svg" size={24} />,
      colorClass: 'stat-cancelled',
    },
  ];

  return (
    <div className="stats-grid">
      {stats.map((stat, idx) => (
        <div key={idx} className={`stat-card ${stat.colorClass}`}>
          <div className="stat-info">
            <span className="stat-label">{stat.label}</span>
            <span className="stat-value">{stat.value}</span>
          </div>
          <div className="stat-icon-wrapper">
            {stat.icon}
          </div>
        </div>
      ))}
    </div>
  );
};

export default StatsGrid;

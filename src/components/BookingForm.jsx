import React, { useState } from 'react';
import { PlusCircle, AlertCircle, Calendar, User, Video, Info } from 'lucide-react';

const BookingForm = ({ onAddBooking }) => {
  const [clientName, setClientName] = useState('');
  const [sessionType, setSessionType] = useState('Podcast Recording');
  const [customSessionType, setCustomSessionType] = useState('');
  const [date, setDate] = useState('');
  const [status, setStatus] = useState('pending');
  const [errors, setErrors] = useState({});

  // Get current date in YYYY-MM-DD format (local time)
  const getTodayDateString = () => {
    const today = new Date();
    const yyyy = today.getFullYear();
    const mm = String(today.getMonth() + 1).padStart(2, '0');
    const dd = String(today.getDate()).padStart(2, '0');
    return `${yyyy}-${mm}-${dd}`;
  };

  const validateForm = () => {
    const formErrors = {};
    const todayStr = getTodayDateString();

    // 1. Client Name Validation
    if (!clientName.trim()) {
      formErrors.clientName = 'Client name is required';
    } else if (clientName.trim().length < 2) {
      formErrors.clientName = 'Name must be at least 2 characters long';
    }

    // 2. Session Type Validation
    const actualSession = sessionType === 'Other' ? customSessionType : sessionType;
    if (sessionType === 'Other' && !customSessionType.trim()) {
      formErrors.sessionType = 'Please specify the custom session type';
    } else if (!actualSession) {
      formErrors.sessionType = 'Session type is required';
    }

    // 3. Date Validation
    if (!date) {
      formErrors.date = 'Booking date is required';
    } else {
      // Direct YYYY-MM-DD lexicographical comparison works perfectly for calendar dates
      if (date < todayStr) {
        formErrors.date = `Date cannot be in the past (Today is ${todayStr})`;
      }
    }

    setErrors(formErrors);
    return Object.keys(formErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      const finalSessionType = sessionType === 'Other' ? customSessionType.trim() : sessionType;
      
      onAddBooking({
        clientName: clientName.trim(),
        sessionType: finalSessionType,
        date,
        status,
      });

      // Reset form fields
      setClientName('');
      setSessionType('Podcast Recording');
      setCustomSessionType('');
      setDate('');
      setStatus('pending');
      setErrors({});
    }
  };

  const sessionOptions = [
    'Podcast Recording',
    'Photography',
    'Video Shoot',
    'Audio Mastering',
    'Band Rehearsal',
    'Other'
  ];

  return (
    <div className="booking-form-container">
      <div className="form-header">
        <h2 className="form-title">
          <PlusCircle size={20} className="form-title-icon" />
          <span>New Studio Booking</span>
        </h2>
        <p className="form-subtitle">Register a client session on client-side state.</p>
      </div>

      <form onSubmit={handleSubmit} noValidate>
        {/* Client Name */}
        <div className="form-group">
          <label htmlFor="clientName" className="form-label">Client Name</label>
          <div className="input-icon-wrapper">
            <User className="input-decor-icon" size={16} />
            <input
              id="clientName"
              type="text"
              className={`form-input ${errors.clientName ? 'input-error' : ''}`}
              placeholder="e.g. Elena Rostova"
              value={clientName}
              onChange={(e) => {
                setClientName(e.target.value);
                if (errors.clientName) setErrors(prev => ({ ...prev, clientName: null }));
              }}
            />
          </div>
          {errors.clientName && (
            <span className="field-error">
              <AlertCircle size={14} className="err-icon" />
              {errors.clientName}
            </span>
          )}
        </div>

        {/* Session Type */}
        <div className="form-group">
          <label htmlFor="sessionType" className="form-label">Session Type</label>
          <div className="input-icon-wrapper">
            <Video className="input-decor-icon" size={16} />
            <select
              id="sessionType"
              className="form-input form-select"
              value={sessionType}
              onChange={(e) => {
                setSessionType(e.target.value);
                if (errors.sessionType) setErrors(prev => ({ ...prev, sessionType: null }));
              }}
            >
              {sessionOptions.map((opt) => (
                <option key={opt} value={opt}>{opt}</option>
              ))}
            </select>
          </div>

          {sessionType === 'Other' && (
            <div className="custom-input-wrapper animate-slide-down">
              <input
                type="text"
                className={`form-input custom-session-input ${errors.sessionType ? 'input-error' : ''}`}
                placeholder="Enter custom session type..."
                value={customSessionType}
                onChange={(e) => {
                  setCustomSessionType(e.target.value);
                  if (errors.sessionType) setErrors(prev => ({ ...prev, sessionType: null }));
                }}
              />
            </div>
          )}
          {errors.sessionType && (
            <span className="field-error">
              <AlertCircle size={14} className="err-icon" />
              {errors.sessionType}
            </span>
          )}
        </div>

        {/* Date Input */}
        <div className="form-group">
          <label htmlFor="bookingDate" className="form-label">Booking Date</label>
          <div className="input-icon-wrapper">
            <Calendar className="input-decor-icon" size={16} />
            <input
              id="bookingDate"
              type="date"
              className={`form-input ${errors.date ? 'input-error' : ''}`}
              min={getTodayDateString()} // Use native browser protection as a first layer
              value={date}
              onChange={(e) => {
                setDate(e.target.value);
                if (errors.date) setErrors(prev => ({ ...prev, date: null }));
              }}
            />
          </div>
          {errors.date && (
            <span className="field-error">
              <AlertCircle size={14} className="err-icon" />
              {errors.date}
            </span>
          )}
        </div>

        {/* Initial Status */}
        <div className="form-group">
          <label htmlFor="status" className="form-label">Status</label>
          <div className="status-radio-group">
            {['pending', 'confirmed', 'cancelled'].map((s) => (
              <label 
                key={s} 
                className={`status-radio-label radio-${s} ${status === s ? 'selected' : ''}`}
              >
                <input
                  type="radio"
                  name="status"
                  value={s}
                  checked={status === s}
                  onChange={() => setStatus(s)}
                  className="status-radio-input"
                />
                <span>{s.charAt(0).toUpperCase() + s.slice(1)}</span>
              </label>
            ))}
          </div>
        </div>

        <button type="submit" className="submit-btn">
          <PlusCircle size={18} />
          <span>Confirm Booking</span>
        </button>

        <div className="form-info-tip">
          <Info size={14} />
          <span>Form validates both empty inputs and past-date reservations.</span>
        </div>
      </form>
    </div>
  );
};

export default BookingForm;

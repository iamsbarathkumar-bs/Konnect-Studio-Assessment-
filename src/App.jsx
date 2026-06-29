import React, { useState } from 'react';
import initialBookings from './data/bookings.json';
import Sidebar from './components/Sidebar';
import StatsGrid from './components/StatsGrid';
import BookingFilters from './components/BookingFilters';
import BookingList from './components/BookingList';
import BookingForm from './components/BookingForm';

import CalendlyEmbed from './components/CalendlyEmbed';
import './App.css';

function App() {
  const [activeTab, setActiveTab] = useState('bookings');
  const [bookings, setBookings] = useState(initialBookings);
  
  // Filtering and view state
  const [filter, setFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('date-asc');
  const [viewMode, setViewMode] = useState('grid');

  // Handle adding a new booking
  const handleAddBooking = (newBookingData) => {
    const newBooking = {
      id: bookings.length > 0 ? Math.max(...bookings.map(b => b.id)) + 1 : 1,
      ...newBookingData,
    };
    // Prepend new bookings so they show up at the top or are sorted correctly
    setBookings(prev => [newBooking, ...prev]);
  };

  // Handle deleting a booking
  const handleDeleteBooking = (id) => {
    if (window.confirm('Are you sure you want to delete this booking?')) {
      setBookings(prev => prev.filter(b => b.id !== id));
    }
  };

  // Handle status cycling (confirmed -> pending -> cancelled -> confirmed)
  const handleStatusChange = (id) => {
    setBookings(prev =>
      prev.map(b => {
        if (b.id === id) {
          let nextStatus;
          if (b.status === 'confirmed') nextStatus = 'pending';
          else if (b.status === 'pending') nextStatus = 'cancelled';
          else nextStatus = 'confirmed';
          return { ...b, status: nextStatus };
        }
        return b;
      })
    );
  };

  // Reset search and filters
  const handleResetFilters = () => {
    setFilter('all');
    setSearchQuery('');
    setSortBy('date-asc');
  };

  // Process data: filter, search, and sort
  const processedBookings = bookings
    .filter(booking => {
      // 1. Status Filter
      if (filter !== 'all' && booking.status !== filter) {
        return false;
      }
      
      // 2. Search Text
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase();
        const clientMatch = booking.clientName.toLowerCase().includes(query);
        const sessionMatch = booking.sessionType.toLowerCase().includes(query);
        return clientMatch || sessionMatch;
      }

      return true;
    })
    .sort((a, b) => {
      // Sort by Date comparison
      if (sortBy === 'date-asc') {
        return a.date.localeCompare(b.date);
      } else {
        return b.date.localeCompare(a.date);
      }
    });

  return (
    <div className="app-container">
      {/* Sidebar Navigation */}
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* Main Panel */}
      <main className="main-content">
        {/* Header Section */}
        <header className="app-header">
          <div className="header-title-section">
            <h1 className="header-title">
              {activeTab === 'bookings' ? 'Studio Bookings' : 'Book a Session'}
            </h1>
            <p className="header-subtitle">
              {activeTab === 'bookings' 
                ? `Manage client sessions and reservations (${processedBookings.length} of ${bookings.length} showing)`
                : 'Configure client meetings and studio live time slots'
              }
            </p>
          </div>
        </header>

        {activeTab === 'bookings' ? (
          <>
            {/* Row 1: Statistics Cards */}
            <StatsGrid bookings={bookings} />

            {/* Row 2: Search, Filters, Sort and View Toggles */}
            <BookingFilters
              filter={filter}
              setFilter={setFilter}
              searchQuery={searchQuery}
              setSearchQuery={setSearchQuery}
              sortBy={sortBy}
              setSortBy={setSortBy}
              viewMode={viewMode}
              setViewMode={setViewMode}
            />

            {/* Row 3: Admin Workspace (Bookings List & New Booking Form) */}
            <div className="dashboard-workspace">
              {/* Left Column: Bookings list (cards / table) */}
              <div className="bookings-section">
                <BookingList
                  bookings={processedBookings}
                  viewMode={viewMode}
                  onDelete={handleDeleteBooking}
                  onStatusChange={handleStatusChange}
                  onResetFilters={handleResetFilters}
                />
              </div>

              {/* Right Column: Add Booking Form */}
              <aside className="booking-form-sidebar">
                <BookingForm onAddBooking={handleAddBooking} />
              </aside>
            </div>
          </>
        ) : (
          <div className="scheduling-section-full">
            <CalendlyEmbed calendlyUrl="https://calendly.com/acme" />
          </div>
        )}
      </main>
    </div>
  );
}

export default App;

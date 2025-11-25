import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { FaHeart, FaBell } from 'react-icons/fa';
import api from '../utils/api';
import './Dashboard.css';

const Dashboard = () => {
  const { user, logout } = useAuth();
  const [profile, setProfile] = useState(null);
  const [trips, setTrips] = useState([]);
  const [loading, setLoading] = useState(true);
  const [unreadCount, setUnreadCount] = useState(0);

  useEffect(() => {
    fetchProfile();
    fetchUnreadCount();
  }, []);

  const fetchProfile = async () => {
    try {
      const response = await api.get('/users/profile');
      setProfile(response.data.user);
      setTrips(response.data.trips);
    } catch (error) {
      console.error('Error fetching profile:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchUnreadCount = async () => {
    try {
      const response = await api.get('/notifications/unread-count');
      setUnreadCount(response.data.unreadCount);
    } catch (error) {
      console.error('Error fetching unread count:', error);
    }
  };

  const handleDeleteTrip = async (tripId) => {
    if (window.confirm('Are you sure you want to delete this trip?')) {
      try {
        await api.delete(`/trips/${tripId}`);
        setTrips(trips.filter(trip => trip._id !== tripId));
        alert('Trip deleted successfully!');
      } catch (error) {
        console.error('Error deleting trip:', error);
        alert(`Failed to delete trip: ${error.response?.data?.message || 'Please try again.'}`);
      }
    }
  };

  if (loading) {
    return (
      <div className="dashboard-container">
        <div className="loading">Loading...</div>
      </div>
    );
  }

  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <div className="header-content">
          <h1>Welcome back, {user?.name}!</h1>
          <div className="header-actions">
          <Link to="/notifications" className="notifications-btn">
                    <FaBell className="notification-icon" />
                    {unreadCount > 0 && (
                      <span className="notification-badge">{unreadCount}</span>
                    )}
                  </Link>
            <Link to="/add-trip" className="btn btn-primary">
              Add New Trip
            </Link>
            <Link to="/community" className="btn btn-secondary">
              Community Feed
            </Link>
            <button onClick={logout} className="btn btn-outline">
              Logout
            </button>
          </div>
        </div>
      </header>

      <main className="dashboard-main">
        <div className="profile-section">
          <h2>Your Profile</h2>
          <div className="profile-card">
            <div className="profile-info">
              <h3>{profile?.name}</h3>
              <p>{profile?.email}</p>
              <p>Member since {new Date(profile?.createdAt).toLocaleDateString()}</p>
            </div>
          </div>
        </div>

        <div className="trips-section">
          <h2>Your Trips ({trips.length})</h2>
          {trips.length === 0 ? (
            <div className="empty-state">
              <p>You haven't created any trips yet.</p>
              <Link to="/add-trip" className="btn btn-primary">
                Create Your First Trip
              </Link>
            </div>
          ) : (
            <div className="trips-grid">
              {trips.map(trip => (
                <div key={trip._id} className="trip-card">
                  {trip.images && trip.images.length > 0 && (
                    <div className="trip-image">
                      <img src={trip.images[0]} alt={trip.title} />
                    </div>
                  )}
                  <div className="trip-content">
                    <h3>{trip.title}</h3>
                    <p className="trip-location">📍 {trip.location}</p>
                    <p className="trip-date">
                      {new Date(trip.date).toLocaleDateString()}
                    </p>
                    <p className="trip-description">
                      {trip.description.length > 100 
                        ? `${trip.description.substring(0, 100)}...` 
                        : trip.description}
                    </p>
                    <div className="trip-actions">
                      <Link to={`/trip/${trip._id}`} className="btn btn-sm btn-primary">
                        View Details
                      </Link>
                      <button 
                        onClick={() => handleDeleteTrip(trip._id)}
                        className="btn btn-sm btn-danger"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default Dashboard;

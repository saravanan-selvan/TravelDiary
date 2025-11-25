import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import api from '../utils/api';
import './TripDetail.css';

const TripDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [trip, setTrip] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchTrip();
  }, [id]);

  const fetchTrip = async () => {
    try {
      const response = await api.get(`/trips/${id}`);
      setTrip(response.data);
    } catch (error) {
      setError('Failed to load trip details');
      console.error('Error fetching trip:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete this trip?')) {
      try {
        console.log('Attempting to delete trip:', id);
        const response = await api.delete(`/trips/${id}`);
        console.log('Delete response:', response.data);
        alert('Trip deleted successfully!');
        navigate('/dashboard');
      } catch (error) {
        console.error('Error deleting trip:', error);
        console.error('Error response:', error.response?.data);
        console.error('Error status:', error.response?.status);
        setError('Failed to delete trip. Please try again.');
        alert(`Failed to delete trip: ${error.response?.data?.message || 'Please try again.'}`);
      }
    }
  };

  if (loading) {
    return (
      <div className="trip-detail-container">
        <div className="loading">Loading trip details...</div>
      </div>
    );
  }

  if (error || !trip) {
    return (
      <div className="trip-detail-container">
        <div className="error-state">
          <h2>Oops!</h2>
          <p>{error || 'Trip not found'}</p>
          <Link to="/dashboard" className="btn btn-primary">
            Back to Dashboard
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="trip-detail-container">
      <div className="trip-detail-header">
        <button onClick={() => navigate(-1)} className="back-button">
          ← Back
        </button>
        <div className="trip-meta">
          <span className="trip-date">
            {new Date(trip.date).toLocaleDateString()}
          </span>
          <span className="trip-location">📍 {trip.location}</span>
        </div>
      </div>

      <div className="trip-detail-content">
        <h1 className="trip-title">{trip.title}</h1>
        
        {trip.user && (
          <div className="trip-author">
            <span>By {trip.user.name}</span>
          </div>
        )}

        {trip.images && trip.images.length > 0 && (
          <div className="trip-images">
            {trip.images.map((image, index) => (
              <div key={index} className="trip-image">
                <img src={image} alt={`${trip.title} ${index + 1}`} />
              </div>
            ))}
          </div>
        )}

        <div className="trip-description">
          <h3>Description</h3>
          <p>{trip.description}</p>
        </div>

        <div className="trip-actions">
          <Link to="/dashboard" className="btn btn-outline">
            Back to Dashboard
          </Link>
          {trip.user && user && trip.user._id === user._id && (
            <button onClick={handleDelete} className="btn btn-danger">
              Delete Trip
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default TripDetail;

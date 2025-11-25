import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FaComment } from 'react-icons/fa';
import api from '../utils/api';
import LikeButton from '../components/LikeButton';
import CommentsSection from '../components/CommentsSection';
import './CommunityFeed.css';

const CommunityFeed = () => {
  const [trips, setTrips] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [searchInput, setSearchInput] = useState('');
  const [filterLocation, setFilterLocation] = useState('');
  const [expandedComments, setExpandedComments] = useState({});

  useEffect(() => {
    fetchPublicTrips();
  }, []);

  useEffect(() => {
    if (searchInput === '' && searchTerm !== '') {
      setSearchTerm('');
    }
  }, [searchInput, searchTerm]);

  const fetchPublicTrips = async () => {
    try {
      const response = await api.get('/trips/public');
      setTrips(response.data);
    } catch (error) {
      console.error('Error fetching public trips:', error);
    } finally {
      setLoading(false);
    }
  };

  const filteredTrips = trips.filter(trip => {
    const matchesSearch = trip.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         trip.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesLocation = filterLocation === '' || 
                           trip.location.toLowerCase().includes(filterLocation.toLowerCase());
    return matchesSearch && matchesLocation;
  });

  const toggleComments = (tripId) => {
    setExpandedComments(prev => ({
      ...prev,
      [tripId]: !prev[tripId]
    }));
  };

  const handleSearchSubmit = (event) => {
    event.preventDefault();
    setSearchTerm(searchInput.trim());
  };

  if (loading) {
    return (
      <div className="community-container">
        <div className="loading">Loading community trips...</div>
      </div>
    );
  }

  return (
    <div className="community-container">
      <header className="community-header">
        <h1>Community Feed</h1>
        <p>Discover amazing trips shared by our community</p>
      </header>

      <div className="filters">
        <div className="search-box">
          <form className="search-control" onSubmit={handleSearchSubmit}>
            <input
              type="text"
              placeholder="Search trips..."
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
            />
            <button type="submit" className="search-btn">
              Search
            </button>
          </form>
        </div>
        <div className="location-filter">
          <input
            type="text"
            placeholder="Filter by location..."
            value={filterLocation}
            onChange={(e) => setFilterLocation(e.target.value)}
          />
        </div>
      </div>

      <main className="community-main">
        {filteredTrips.length === 0 ? (
          <div className="empty-state">
            <h3>No trips found</h3>
            <p>
              {searchTerm || filterLocation 
                ? 'Try adjusting your search or filters'
                : 'No public trips have been shared yet'
              }
            </p>
            <Link to="/add-trip" className="btn btn-primary">
              Share Your First Trip
            </Link>
          </div>
        ) : (
          <div className="trips-grid">
            {filteredTrips.map(trip => (
              <div key={trip._id} className="trip-card">
                {trip.images && trip.images.length > 0 && (
                  <div className="trip-image">
                    <img src={trip.images[0]} alt={trip.title} />
                  </div>
                )}
                <div className="trip-content">
                  <h3>{trip.title}</h3>
                  <p className="trip-author">by {trip.user?.name}</p>
                  <p className="trip-location">📍 {trip.location}</p>
                  <p className="trip-date">
                    {new Date(trip.date).toLocaleDateString()}
                  </p>
                  <p className="trip-description">
                    {trip.description.length > 120 
                      ? `${trip.description.substring(0, 120)}...` 
                      : trip.description}
                  </p>
                  <div className="trip-actions">
                    <div className="trip-interactions">
                      <LikeButton tripId={trip._id} initialLikesCount={trip.likesCount || 0} />
                          <button
                            onClick={() => toggleComments(trip._id)}
                            className="comment-toggle-btn"
                          >
                            <FaComment className="comment-icon" />
                            Comments
                          </button>
                    </div>
                    <Link to={`/trip/${trip._id}`} className="btn btn-primary">
                      View Details
                    </Link>
                  </div>
                  
                  {expandedComments[trip._id] && (
                    <div className="comments-expanded">
                      <CommentsSection tripId={trip._id} />
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
};

export default CommunityFeed;

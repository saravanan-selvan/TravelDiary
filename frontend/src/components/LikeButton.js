import React, { useState, useEffect, useCallback } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { FaHeart } from 'react-icons/fa';
import api from '../utils/api';
import './LikeButton.css';

const LikeButton = ({ tripId, initialLikesCount = 0 }) => {
  const { user } = useAuth();
  const [isLiked, setIsLiked] = useState(false);
  const [likesCount, setLikesCount] = useState(initialLikesCount);
  const [loading, setLoading] = useState(false);

  const checkLikeStatus = useCallback(async () => {
    try {
      const response = await api.get(`/likes/trip/${tripId}/status`);
      setIsLiked(response.data.liked);
    } catch (error) {
      console.error('Error checking like status:', error);
    }
  }, [tripId]);

  useEffect(() => {
    if (user) {
      checkLikeStatus();
    }
  }, [user, checkLikeStatus]);

  const handleLike = async () => {
    if (!user) {
      alert('Please log in to like trips');
      return;
    }

    try {
      setLoading(true);
      
      if (isLiked) {
        await api.delete(`/likes/trip/${tripId}`);
        setLikesCount(likesCount - 1);
        setIsLiked(false);
      } else {
        await api.post(`/likes/trip/${tripId}`);
        setLikesCount(likesCount + 1);
        setIsLiked(true);
      }
    } catch (error) {
      console.error('Error toggling like:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <button
      onClick={handleLike}
      disabled={loading}
      className={`like-button ${isLiked ? 'liked' : ''} ${loading ? 'loading' : ''}`}
    >
      <FaHeart className={`like-icon ${isLiked ? 'liked' : ''}`} />
      <span className="like-count">{likesCount}</span>
    </button>
  );
};

export default LikeButton;



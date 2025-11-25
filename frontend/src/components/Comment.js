import React, { useState } from 'react';
import { FaHeart, FaTrashAlt, FaUserCircle } from 'react-icons/fa';
import { useAuth } from '../contexts/AuthContext';
import api from '../utils/api';
import './Comment.css';

const Comment = ({ comment, onDelete }) => {
  const { user } = useAuth();
  const [isLiked, setIsLiked] = useState(false);
  const [likesCount, setLikesCount] = useState(comment.likes?.length || 0);

  const handleLike = async () => {
    try {
      if (isLiked) {
        await api.delete(`/comments/${comment._id}/like`);
        setLikesCount(likesCount - 1);
      } else {
        await api.post(`/comments/${comment._id}/like`);
        setLikesCount(likesCount + 1);
      }
      setIsLiked(!isLiked);
    } catch (error) {
      console.error('Error toggling like:', error);
    }
  };

  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete this comment?')) {
      try {
        await api.delete(`/comments/${comment._id}`);
        onDelete(comment._id);
      } catch (error) {
        console.error('Error deleting comment:', error);
      }
    }
  };

  const canDelete = user && (
    comment.user._id === user.id || 
    comment.user._id === user._id
  );

  return (
    <div className="comment">
      <div className="comment-header">
        <div className="comment-author">
          <div className="author-avatar">
            <FaUserCircle />
          </div>
          <div className="author-info">
            <span className="author-name">{comment.user.name}</span>
            <span className="comment-date">
              {new Date(comment.createdAt).toLocaleDateString()}
            </span>
          </div>
        </div>
        {canDelete && (
          <button onClick={handleDelete} className="delete-comment-btn">
            <FaTrashAlt />
          </button>
        )}
      </div>
      
      <div className="comment-content">
        <p>{comment.content}</p>
      </div>
      
      <div className="comment-actions">
        <button 
          onClick={handleLike}
          className={`like-btn ${isLiked ? 'liked' : ''}`}
          type="button"
        >
          <FaHeart className="like-icon" />
          <span>{likesCount}</span>
        </button>
      </div>
    </div>
  );
};

export default Comment;



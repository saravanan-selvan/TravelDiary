import React, { useState, useEffect, useCallback } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { FaPaperPlane } from 'react-icons/fa';
import api from '../utils/api';
import Comment from './Comment';
import './CommentsSection.css';

const CommentsSection = ({ tripId }) => {
  const { user } = useAuth();
  const [comments, setComments] = useState([]);
  const [newComment, setNewComment] = useState('');
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const fetchComments = useCallback(async () => {
    try {
      setLoading(true);
      const response = await api.get(`/comments/trip/${tripId}`);
      setComments(response.data);
    } catch (error) {
      console.error('Error fetching comments:', error);
    } finally {
      setLoading(false);
    }
  }, [tripId]);

  useEffect(() => {
    fetchComments();
  }, [fetchComments]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!newComment.trim() || !user) return;

    try {
      setSubmitting(true);
      const response = await api.post('/comments', {
        content: newComment.trim(),
        tripId
      });
      
      setComments([response.data, ...comments]);
      setNewComment('');
    } catch (error) {
      console.error('Error adding comment:', error);
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeleteComment = (commentId) => {
    setComments(comments.filter(comment => comment._id !== commentId));
  };

  return (
    <div className="comments-section">
      <h3 className="comments-title">Comments ({comments.length})</h3>
      
      {user && (
        <form onSubmit={handleSubmit} className="comment-form">
          <div className="comment-input-group">
            <textarea
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              placeholder="Write a comment..."
              className="comment-input"
              rows="3"
              maxLength="500"
            />
            <div className="comment-char-count">
              {newComment.length}/500
            </div>
          </div>
          <button 
            type="submit" 
            className="submit-comment-btn"
            disabled={!newComment.trim() || submitting}
          >
            <FaPaperPlane className="send-icon" />
            {submitting ? 'Posting...' : 'Post Comment'}
          </button>
        </form>
      )}

      {!user && (
        <div className="login-prompt">
          <p>Please log in to comment</p>
        </div>
      )}

      <div className="comments-list">
        {loading ? (
          <div className="loading-comments">Loading comments...</div>
        ) : comments.length === 0 ? (
          <div className="no-comments">
            <p>No comments yet. Be the first to comment!</p>
          </div>
        ) : (
          comments.map(comment => (
            <Comment
              key={comment._id}
              comment={comment}
              onDelete={handleDeleteComment}
            />
          ))
        )}
      </div>
    </div>
  );
};

export default CommentsSection;



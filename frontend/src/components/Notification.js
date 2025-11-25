import React from 'react';
import './Notification.css';

const Notification = ({ notification, onMarkAsRead, onDelete }) => {
  const getNotificationIcon = (type) => {
    switch (type) {
      case 'like':
        return '❤️';
      case 'comment':
        return '💬';
      case 'follow':
        return '👥';
      default:
        return '🔔';
    }
  };

  const getNotificationColor = (type) => {
    switch (type) {
      case 'like':
        return '#ff6b6b';
      case 'comment':
        return '#4ecdc4';
      case 'follow':
        return '#45b7d1';
      default:
        return '#667eea';
    }
  };

  const handleMarkAsRead = () => {
    if (!notification.isRead) {
      onMarkAsRead(notification._id);
    }
  };

  const handleDelete = () => {
    onDelete(notification._id);
  };

  return (
    <div 
      className={`notification ${notification.isRead ? 'read' : 'unread'}`}
      onClick={handleMarkAsRead}
    >
      <div className="notification-icon" style={{ color: getNotificationColor(notification.type) }}>
        {getNotificationIcon(notification.type)}
      </div>
      
      <div className="notification-content">
        <div className="notification-message">
          {notification.message}
        </div>
        <div className="notification-meta">
          <span className="notification-sender">
            {notification.sender?.name}
          </span>
          <span className="notification-time">
            {new Date(notification.createdAt).toLocaleDateString()}
          </span>
        </div>
      </div>
      
      <div className="notification-actions">
        <button 
          onClick={(e) => {
            e.stopPropagation();
            handleDelete();
          }}
          className="delete-notification-btn"
        >
          ×
        </button>
      </div>
    </div>
  );
};

export default Notification;



import React from 'react';
import { useUser } from '../contexts/UserContext.jsx';
import "./notifications.css"

const NotificationsPage = () => {
  const { notifications, user } = useUser();

  if (!user) {
    return (
      <div className="notifications-container">
        <div className="empty-state">
          <div className="empty-state-icon">🔒</div>
          <h3 className="empty-state-title">Authentication Required</h3>
          <p className="empty-state-description">
            Please login to view your notifications.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="notifications-container">
      <div className="notifications-header">
        <h1 className="notifications-title">Your Notifications</h1>
        <p className="notifications-subtitle">
          Stay updated with the latest activities and alerts
        </p>
      </div>

      {notifications.length === 0 ? (
        <div className="empty-state">
          <div className="empty-state-icon">📭</div>
          <h3 className="empty-state-title">No Notifications</h3>
          <p className="empty-state-description">
            You don't have any notifications yet. We'll notify you when something important happens.
          </p>
          <button className="refresh-button">
            <span>Refresh</span>
            <span>🔄</span>
          </button>
        </div>
      ) : (
        <ul className="notifications-list">
          {notifications.map((notif) => (
            <li key={notif.id || notif._id} className={`notification-item ${notif.unread ? 'unread' : ''}`}>
              <h3 className="notification-title">
                {notif.title}
                {notif.unread && <span className="unread-badge"></span>}
              </h3>
              <p className="notification-message">{notif.message}</p>
              <div className="notification-meta">
                <span className="notification-time">
                  {new Date(notif.timestamp).toLocaleString()}
                </span>
                <div className="notification-actions">
                  <button className="notification-button">
                    <span>Mark as read</span>
                  </button>
                  <button className="notification-button primary">
                    <span>View</span>
                  </button>
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default NotificationsPage;
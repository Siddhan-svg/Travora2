import { useState } from 'react';
import DashboardShell from '@/components/DashboardShell';
import { useStore } from '@/store/useStore';
import './DashboardPage.css';

export function ProfilePage() {
  const { logout, setCurrentPage } = useStore();
  const [notifications, setNotifications] = useState({
    push: true,
    email: true,
    budget: false,
  });

  return (
    <DashboardShell title="Profile" subtitle="Your account settings" activePage="profile">
      <div className="profile-hero animate-slide-up">
        <div className="profile-avatar-large">A</div>
        <div className="profile-info">
          <h2>Alex Morgan</h2>
          <p>alex@travora.com</p>
          <span className="profile-badge">⭐ Premium Member</span>
        </div>
      </div>

      <div className="settings-grid animate-scale-in" style={{ animationDelay: '0.1s' }}>
        <div className="settings-card">
          <h3>
            <span>👤</span> Account
          </h3>
          <div className="setting-item">
            <span className="setting-label">Full Name</span>
            <span className="setting-value">Alex Morgan</span>
          </div>
          <div className="setting-item">
            <span className="setting-label">Email</span>
            <span className="setting-value">alex@travora.com</span>
          </div>
          <div className="setting-item">
            <span className="setting-label">Phone</span>
            <span className="setting-value">+1 (555) 123-4567</span>
          </div>
        </div>

        <div className="settings-card">
          <h3>
            <span>⚙️</span> Preferences
          </h3>
          <div className="setting-item">
            <span className="setting-label">Currency</span>
            <span className="setting-value">USD ($)</span>
          </div>
          <div className="setting-item">
            <span className="setting-label">Time Zone</span>
            <span className="setting-value">UTC-08 (PST)</span>
          </div>
          <div className="setting-item">
            <span className="setting-label">Language</span>
            <span className="setting-value">English</span>
          </div>
        </div>

        <div className="settings-card">
          <h3>
            <span>🔔</span> Notifications
          </h3>
          <div className="setting-item">
            <span className="setting-label">Push Notifications</span>
            <button
              className={`toggle-switch ${notifications.push ? 'active' : ''}`}
              onClick={() => setNotifications((prev) => ({ ...prev, push: !prev.push }))}
            />
          </div>
          <div className="setting-item">
            <span className="setting-label">Email Alerts</span>
            <button
              className={`toggle-switch ${notifications.email ? 'active' : ''}`}
              onClick={() => setNotifications((prev) => ({ ...prev, email: !prev.email }))}
            />
          </div>
          <div className="setting-item">
            <span className="setting-label">Budget Warnings</span>
            <button
              className={`toggle-switch ${notifications.budget ? 'active' : ''}`}
              onClick={() => setNotifications((prev) => ({ ...prev, budget: !prev.budget }))}
            />
          </div>
        </div>

        <div className="settings-card">
          <h3>
            <span>✈️</span> Travel Style
          </h3>
          <div className="setting-item">
            <span className="setting-label">Style</span>
            <span className="setting-value">Comfort</span>
          </div>
          <div className="setting-item">
            <span className="setting-label">Budget Range</span>
            <span className="setting-value">$3,000 - $5,000</span>
          </div>
          <div className="setting-item">
            <span className="setting-label">Trip Type</span>
            <span className="setting-value">Leisure</span>
          </div>
        </div>
      </div>

      <div className="action-buttons animate-scale-in" style={{ animationDelay: '0.2s' }}>
        <button className="btn btn-primary">Edit Profile</button>
        <button className="btn btn-outline">Change Password</button>
        <button
          className="logout-btn"
          onClick={() => {
            logout();
            setCurrentPage('login');
          }}
        >
          Logout
        </button>
      </div>
    </DashboardShell>
  );
}

export default ProfilePage;

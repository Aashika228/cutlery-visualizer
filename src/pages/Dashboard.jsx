import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { Plus, Clock, Heart } from 'lucide-react';
import { useLayout } from '../context/LayoutContext';
import './Dashboard.css';

const Dashboard = () => {
  const { drafts, likedDesigns, activityLog, clearTable, loadDraft } = useLayout();
  const navigate = useNavigate();

  const handleNewLayout = () => {
    clearTable();
    navigate('/customization');
  };

  const handleLoadDraft = (draftId) => {
    loadDraft(draftId);
    navigate('/customization');
  };

  return (
    <div className="dashboard-page animate-fade-in">
      <div className="dashboard-header">
        <h1 className="serif-font">My Space</h1>
        <p>Welcome back to DecoTable. Pick up where you left off or start fresh.</p>
      </div>

      <div className="dashboard-grid">
        <div className="dash-card create-card" onClick={handleNewLayout} style={{ cursor: 'pointer' }}>
          <div className="dash-icon"><Plus size={32} /></div>
          <h3>New Layout</h3>
          <p>Start a new interactive table design</p>
        </div>

        <div className="dash-card">
          <div className="dash-icon"><Clock size={28} /></div>
          <h3>Recent Designs</h3>
          <p>You have {drafts.length} unsaved draft{drafts.length !== 1 ? 's' : ''}</p>
          <a href="#drafts-section" className="dash-link">View Drafts</a>
        </div>

        <NavLink to="/liked" className="dash-card" style={{ textDecoration: 'none' }}>
          <div className="dash-icon"><Heart size={28} /></div>
          <h3>Saved Inspiration</h3>
          <p>{likedDesigns.length} item{likedDesigns.length !== 1 ? 's' : ''} in your liked gallery</p>
          <span className="dash-link">View Gallery</span>
        </NavLink>
      </div>

      <div className="dashboard-columns">
        <section className="recent-activity" style={{ flex: 1 }}>
          <h3 className="serif-font">Recent Activity</h3>
          <div className="activity-list">
            {activityLog.map((activity) => (
              <div key={activity.id} className="activity-item">
                <div className="activity-dot"></div>
                <p>{activity.text}</p>
                <span className="activity-time">{activity.time}</span>
              </div>
            ))}
            {activityLog.length === 0 && (
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>No recent activity to show.</p>
            )}
          </div>
        </section>

        <section id="drafts-section" className="my-drafts" style={{ flex: 1 }}>
          <h3 className="serif-font">My Drafts</h3>
          <div className="drafts-grid">
            {drafts.map((draft) => (
              <div key={draft.id} className="draft-card">
                <div className="draft-info">
                  <h4 className="serif-font">{draft.name}</h4>
                  <p className="draft-meta">
                    Saved: {new Date(draft.timestamp).toLocaleDateString()}
                    <br />
                    Ambience: <span style={{ textTransform: 'capitalize' }}>{draft.config?.ambience || 'Standard'}</span>
                  </p>
                </div>
                <button 
                  className="btn-secondary load-draft-btn" 
                  onClick={() => handleLoadDraft(draft.id)}
                >
                  Edit Layout
                </button>
              </div>
            ))}
            {drafts.length === 0 && (
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>You don't have any saved drafts yet.</p>
            )}
          </div>
        </section>
      </div>
    </div>
  );
};

export default Dashboard;

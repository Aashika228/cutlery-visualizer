import React from 'react';
import { Heart, Grid } from 'lucide-react';
import { useLayout } from '../context/LayoutContext';
import { mockDesigns } from '../data/mockData';
import './LikedDesigns.css';

const LikedDesigns = () => {
  const { likedDesigns, toggleLike } = useLayout();
  
  const savedDesigns = mockDesigns.filter(d => likedDesigns.includes(d.id));

  return (
    <div className="liked-page animate-fade-in">
      <div className="liked-header">
        <h1 className="serif-font">Saved Inspiration</h1>
        <p>Your personal collection of curated tabletops and aesthetics.</p>
        
        <div className="liked-controls">
          <span>{savedDesigns.length} Item{savedDesigns.length !== 1 ? 's' : ''}</span>
          <div className="view-toggle">
            <Grid size={20} />
          </div>
        </div>
      </div>

      <div className="liked-grid">
        {savedDesigns.map(item => (
          <div key={item.id} className="liked-card">
            <div className="img-wrap">
              <img src={item.img} alt={item.title} />
              <button 
                className="heart-btn is-liked" 
                onClick={(e) => {
                  e.preventDefault();
                  toggleLike(item.id, item.title);
                }}
              >
                <Heart size={20} fill="currentColor" />
              </button>
            </div>
            <div className="card-info">
              <h3 className="serif-font">{item.title}</h3>
              <p>Saved to "Favorites"</p>
            </div>
          </div>
        ))}
        {savedDesigns.length === 0 && (
          <p style={{ gridColumn: '1 / -1', textAlign: 'center', padding: '40px', color: 'var(--text-secondary)' }}>You haven't liked any designs yet. Explore to find some inspiration!</p>
        )}
      </div>
    </div>
  );
};

export default LikedDesigns;

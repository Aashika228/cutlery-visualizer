import React, { useState } from 'react';
import { Search, Heart } from 'lucide-react';
import { NavLink } from 'react-router-dom';
import { mockThemes, mockDesigns } from '../data/mockData';
import { useLayout } from '../context/LayoutContext';
import './Explore.css';

const Explore = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const { likedDesigns, toggleLike } = useLayout();

  const filteredThemes = mockThemes.filter(t => 
    t.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const filteredDesigns = mockDesigns.filter(d => 
    d.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
    d.theme.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="explore-page animate-fade-in">
      <div className="explore-hero">
        <h1 className="serif-font">What will you design today?</h1>
        <div className="search-bar">
          <Search className="search-icon" size={20} />
          <input 
            type="text" 
            placeholder="Search themes, styles, or inspiration..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      <div className="theme-scroll">
        {filteredThemes.map(t => (
          <NavLink to={`/theme/${t.toLowerCase().replace(/\s+/g, '-')}`} key={t} className="theme-pill" style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '6px 16px 6px 6px' }}>
            <img 
              src={`https://images.unsplash.com/photo-1549488344-c116c49c7161?w=50&q=80&auto=format&fit=crop`} 
              alt={t} 
              style={{ width: '24px', height: '24px', borderRadius: '50%', objectFit: 'cover' }}
            />
            {t}
          </NavLink>
        ))}
      </div>

      <div className="explore-grid">
        {filteredDesigns.length > 0 ? (
          filteredDesigns.map(design => {
            const isLiked = likedDesigns.includes(design.id);
            return (
              <NavLink to={`/design/${design.id}`} key={design.id} className="explore-card">
                <img src={design.img} alt={design.title} />
                <button 
                  className={`heart-btn ${isLiked ? 'is-liked' : ''}`}
                  style={{ position: 'absolute', top: '15px', right: '15px', background: 'rgba(255,255,255,0.2)', backdropFilter: 'blur(4px)', border: 'none', borderRadius: '50%', padding: '8px', cursor: 'pointer', zIndex: 10 }}
                  onClick={(e) => {
                    e.preventDefault();
                    toggleLike(design.id, design.title);
                  }}
                >
                  <Heart size={18} fill={isLiked ? "currentColor" : "none"} color={isLiked ? "var(--error-color)" : "#fff"} />
                </button>
                <div className="card-overlay">
                  <span className="serif-font">{design.title}</span>
                </div>
              </NavLink>
            );
          })
        ) : (
          <p className="no-results">No designs found for "{searchTerm}".</p>
        )}
      </div>
    </div>
  );
};

export default Explore;

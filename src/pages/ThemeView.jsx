import React from 'react';
import { useParams, NavLink } from 'react-router-dom';
import { ChevronLeft } from 'lucide-react';
import { mockDesigns } from '../data/mockData';
import './ThemeView.css';

const ThemeView = () => {
  const { id } = useParams();
  
  // Create a display-friendly version of the theme id (e.g. "boho-chic" -> "Boho Chic")
  const themeName = id ? id.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ') : "Theme";

  const themeDesigns = mockDesigns.filter(d => d.theme.toLowerCase() === themeName.toLowerCase());

  return (
    <div className="theme-page animate-fade-in">
      <div className="theme-hero">
        <div className="back-nav static-back-nav">
          <NavLink to="/explore"><ChevronLeft size={16} /> Back to Explore</NavLink>
        </div>
        <h1 className="serif-font">{themeName}</h1>
        <p>Explore an exclusive curation of elements blending into perfect {themeName.toLowerCase()} harmony.</p>
      </div>

      <div className="theme-grid">
        {themeDesigns.length > 0 ? (
          themeDesigns.map((design) => (
            <NavLink to={`/design/${design.id}`} key={design.id} className="theme-item" style={{ textDecoration: 'none', display: 'block' }}>
              <img 
                src={design.img} 
                alt={design.title} 
                onError={(e) => {
                  e.target.src = "https://images.unsplash.com/photo-1549488344-c116c49c7161?w=400&q=80";
                }}
              />
              <div style={{ padding: '10px 0', textAlign: 'center', color: 'var(--text-primary)' }}>
                <span className="serif-font" style={{ fontSize: '1.2rem' }}>{design.title}</span>
              </div>
            </NavLink>
          ))
        ) : (
          <p style={{ gridColumn: '1 / -1', textAlign: 'center', padding: '40px' }}>No designs available for this theme yet.</p>
        )}
      </div>
      
      <div className="theme-cta">
        <h2 className="serif-font">Bring {themeName} to your table</h2>
        <NavLink to="/customization" className="btn-primary">Start Designing</NavLink>
      </div>
    </div>
  );
};

export default ThemeView;

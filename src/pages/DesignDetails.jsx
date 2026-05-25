import React from 'react';
import { useParams, NavLink } from 'react-router-dom';
import { ChevronLeft } from 'lucide-react';
import { mockDesigns } from '../data/mockData';
import './DesignDetails.css';

const DesignDetails = () => {
  const { id } = useParams();
  const design = mockDesigns.find(d => d.id === id) || { 
    title: "Curated Design", 
    img: "https://images.unsplash.com/photo-1549488344-c116c49c7161?w=1000&q=80", 
    desc: "A beautiful curated tablescape.",
    theme: "Minimalist"
  };

  return (
    <div className="design-details-page animate-fade-in">
      <div className="back-nav">
        <NavLink to="/explore"><ChevronLeft size={16} /> Back to Explore</NavLink>
      </div>
      
      <div className="design-details-content">
        <div className="design-img-col">
          <img src={design.img} alt={design.title} />
        </div>
        <div className="design-info-col">
          <span style={{ textTransform: 'uppercase', letterSpacing: '2px', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>{design.theme} Theme</span>
          <h1 className="serif-font" style={{ marginTop: '0.5rem' }}>{design.title}</h1>
          <p className="design-desc">{design.desc || `An elegant tablescape inspired by the ${design.theme} aesthetic.`}</p>
          
          <div className="design-actions">
            <NavLink to="/customization" className="btn-primary">Apply to My Table</NavLink>
            <button className="btn-secondary">Save to Collection</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DesignDetails;

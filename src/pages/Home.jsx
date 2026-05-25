import React from 'react';
import { NavLink } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { mockProducts } from '../data/mockData';
import './Home.css';

const Home = () => {
  return (
    <div className="home-page animate-fade-in">
      <section className="hero-section">
        <div className="hero-content">
          <h1 className="serif-font">Curate Your Perfect Table</h1>
          <p>Discover sophisticated dining aesthetics and customize your tablescape layout perfectly down to the last spoon.</p>
          <div className="hero-actions">
            <NavLink to="/customization" className="btn-primary">Start Designing</NavLink>
            <NavLink to="/explore" className="btn-secondary">Explore Concepts <ArrowRight size={16} /></NavLink>
          </div>
        </div>
        <div className="hero-image">
          <img src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" alt="Elegant dining table" />
        </div>
      </section>

      <section className="new-arrivals">
        <h2 className="serif-font section-title">New Arrivals</h2>
        <div className="arrival-grid">
          {mockProducts.slice(0, 3).map(item => (
            <NavLink to={`/item/${item.id}`} key={item.id} className="arrival-card" style={{ textDecoration: 'none', color: 'inherit' }}>
              <div className="arrival-img">
                <img src={item.img} alt={item.name} />
              </div>
              <div className="arrival-info">
                <h3>{item.name}</h3>
                <p>{item.desc.substring(0, 40)}...</p>
                <span className="price">{item.price}</span>
              </div>
            </NavLink>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;

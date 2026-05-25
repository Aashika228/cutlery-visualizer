import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { Search, Filter } from 'lucide-react';
import { mockProducts } from '../data/mockData';
import './Catalogue.css';

const categories = ['All', 'Plate', 'Fork', 'Knife', 'Spoon', 'Bowl', 'Cup'];

const Catalogue = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredProducts = mockProducts.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          product.desc.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = activeCategory === 'All' || product.type.toLowerCase() === activeCategory.toLowerCase();
    
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="catalogue-page animate-fade-in">
      <div className="catalogue-header">
        <h1 className="serif-font">Our Collection</h1>
        <p>Explore our complete range of premium cutlery and dinnerware.</p>
      </div>

      <div className="catalogue-controls">
        <div className="search-bar catalogue-search">
          <Search size={20} className="search-icon" />
          <input 
            type="text" 
            placeholder="Search products, materials, or descriptions..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        
        <div className="category-filters">
          <Filter size={18} style={{ color: 'var(--text-secondary)' }} />
          <div className="filter-scroll">
            {categories.map(cat => (
              <button 
                key={cat} 
                className={`filter-btn ${activeCategory === cat ? 'active' : ''}`}
                onClick={() => setActiveCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="catalogue-grid">
        {filteredProducts.length > 0 ? (
          filteredProducts.map(product => (
            <NavLink to={`/item/${product.id}`} key={product.id} className="product-card">
              <div className="product-img-wrap">
                <img src={product.img} alt={product.name} />
                <div className="product-type-badge">{product.type}</div>
              </div>
              <div className="product-info">
                <h3 className="serif-font">{product.name}</h3>
                <p className="price">{product.price}</p>
                <p className="material">{product.material}</p>
              </div>
            </NavLink>
          ))
        ) : (
          <div className="no-results-msg">
            <p>No products found matching your criteria.</p>
            <button className="btn-secondary" onClick={() => { setSearchTerm(''); setActiveCategory('All'); }}>Clear Filters</button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Catalogue;

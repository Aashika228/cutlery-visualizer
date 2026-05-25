import React from 'react';
import { NavLink, useParams } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { mockProducts } from '../data/mockData';
import './ItemDetails.css';

const ItemDetails = () => {
  const { id } = useParams();
  const item = mockProducts.find(p => p.id === id) || mockProducts[0];

  return (
    <div className="item-page animate-fade-in">
      <div className="breadcrumb">
        <NavLink to="/explore">Explore</NavLink>
        <ChevronRight size={14} />
        <NavLink to="/explore">Cutlery</NavLink>
        <ChevronRight size={14} />
        <span>{item.name}</span>
      </div>

      <div className="item-container">
        <div className="item-gallery">
          <img src={item.img} alt={item.name} className="main-image"/>
        </div>
        
        <div className="item-info-panel">
          <h1 className="serif-font">{item.name}</h1>
          <span className="price">{item.price}</span>
          
          <p className="description">
            {item.desc}
          </p>

          <div className="item-specifications">
            <div className="spec-row">
              <span className="spec-label">Material</span>
              <span className="spec-value">{item.material}</span>
            </div>
            <div className="spec-row">
              <span className="spec-label">Dimensions</span>
              <span className="spec-value">{item.dimensions}</span>
            </div>
            <div className="spec-row">
              <span className="spec-label">Care</span>
              <span className="spec-value">{item.care}</span>
            </div>
          </div>

          <div className="actions">
            <button className="add-cart-btn">Add to Cart</button>
            <NavLink to="/customization" className="use-design-btn">Use in Customization Board</NavLink>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ItemDetails;

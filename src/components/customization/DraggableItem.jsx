import React from 'react';
import Draggable from 'react-draggable';
import { useLayout } from '../../context/LayoutContext';
import { X, RotateCw } from 'lucide-react';
import './DraggableItem.css';

const itemEmojis = {
  plate: '🍽️',
  fork: '🍴',
  knife: '🔪',
  spoon: '🥄',
  bowl: '🥣',
  cup: '☕'
};

const DraggableItem = ({ item }) => {
  const { updateItemPosition, updateItemRotation, removeItem, selectedItemId, setSelectedItemId } = useLayout();
  const isSelected = selectedItemId === item.id;

  const handleDrag = (e, data) => {
    updateItemPosition(item.id, data.x, data.y);
  };

  const handleRotate = (e) => {
    e.stopPropagation();
    updateItemRotation(item.id, item.rotation + 45);
  };

  const handleDelete = (e) => {
    e.stopPropagation();
    removeItem(item.id);
  };

  const nodeRef = React.useRef(null);

  return (
    <Draggable
      nodeRef={nodeRef}
      bounds="parent"
      position={{ x: item.x, y: item.y }}
      onDrag={handleDrag}
      onStart={(e) => {
        // Prevent drag from starting if clicking controls
        if (e.target.closest('.control-btn')) return false;
        setSelectedItemId(item.id);
      }}
    >
      <div 
        ref={nodeRef}
        className={`draggable-wrapper ${isSelected ? 'selected' : ''}`}
        style={{ position: 'absolute' }}
        onClick={(e) => {
          e.stopPropagation();
          setSelectedItemId(item.id);
        }}
      >
        <div 
          className="draggable-item" 
          style={{ transform: `rotate(${item.rotation}deg)` }}
        >
          <div className="item-content">
            {item.type === 'plate' && item.data?.img ? (
              <div className="plate-image-wrapper">
                <img 
                  src={item.data.img} 
                  alt={item.data.name} 
                  className="plate-visual-img" 
                  draggable="false"
                />
              </div>
            ) : (
              <span className="item-emoji-display" style={{ fontSize: item.type === 'plate' ? '6rem' : '3rem' }}>
                {itemEmojis[item.type]}
              </span>
            )}
            
            {/* Logo overlay on plate */}
            {item.type === 'plate' && item.logoUrl && (
              <div className="plate-logo-container" style={{
                left: `${item.logoPos.x}%`,
                top: `${item.logoPos.y}%`
              }}>
                <img src={item.logoUrl} alt="Logo" className="plate-logo" draggable="false" />
              </div>
            )}
          </div>
        </div>

        {isSelected && (
          <div className="item-controls">
            <button className="control-btn rotate-btn" onClick={handleRotate}><RotateCw size={14}/></button>
            <button className="control-btn delete-btn" onClick={handleDelete}><X size={14}/></button>
          </div>
        )}
      </div>
    </Draggable>
  );
};

export default DraggableItem;

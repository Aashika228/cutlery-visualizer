import React, { useRef, useEffect } from 'react';
import { useLayout } from '../../context/LayoutContext';
import DraggableItem from './DraggableItem';
import './TableCanvas.css';

const TableCanvas = () => {
  const { tableConfig, items, selectedItemId, setSelectedItemId } = useLayout();
  const canvasRef = useRef(null);

  const getTableClass = () => {
    return `table-surface ambience-${tableConfig.ambience}`;
  };

  const handleCanvasClick = (e) => {
    if (e.target === canvasRef.current || e.target.classList.contains('table-surface')) {
      setSelectedItemId(null);
    }
  };

  return (
    <div className="canvas-container" onClick={handleCanvasClick} ref={canvasRef}>
      <div className={getTableClass()}>
        {items.map(item => (
          <DraggableItem key={item.id} item={item} />
        ))}
      </div>
    </div>
  );
};

export default TableCanvas;

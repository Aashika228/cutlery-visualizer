import React, { useState } from 'react';
import Sidebar from '../components/customization/Sidebar';
import TableCanvas from '../components/customization/TableCanvas';
import AIGeneratorModal from '../components/customization/AIGeneratorModal';
import { useLayout } from '../context/LayoutContext';
import './CustomizationView.css';

const CustomizationView = () => {
  const [showModal, setShowModal] = useState(false);
  const { tableConfig, items } = useLayout();

  const handleGenerate = () => {
    setShowModal(true);
  };

  return (
    <div className="customization-view animate-fade-in">
      <Sidebar onGenerate={handleGenerate} />
      <div className="canvas-wrapper">
        <TableCanvas />
      </div>
      
      {showModal && (
        <AIGeneratorModal 
          onClose={() => setShowModal(false)} 
          layoutData={{ config: tableConfig, items }} 
        />
      )}
    </div>
  );
};

export default CustomizationView;

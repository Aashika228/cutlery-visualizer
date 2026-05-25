import React, { useRef, useState } from 'react';
import { useLayout } from '../../context/LayoutContext';
import { Settings, PlusSquare, Image as ImageIcon, Save, Wand2, CheckCircle, Database, FileSpreadsheet } from 'lucide-react';
import { mockAmbiences } from '../../data/mockData';
import { occasions } from '../../data/plateDatabase';
import * as XLSX from 'xlsx';
import './Sidebar.css';

const itemTypes = [
  { id: 'plate', label: 'Plate', emoji: '🍽️' },
  { id: 'fork', label: 'Fork', emoji: '🍴' },
  { id: 'knife', label: 'Knife', emoji: '🔪' },
  { id: 'spoon', label: 'Spoon', emoji: '🥄' },
  { id: 'bowl', label: 'Bowl', emoji: '🥣' },
  { id: 'cup', label: 'Cup', emoji: '☕' }
];

const Sidebar = ({ onGenerate }) => {
  const { tableConfig, setTableConfig, plates, setPlates, addItem, updateItemData, selectedItemId, setItemLogo, items, saveDraft } = useLayout();
  const fileInputRef = useRef(null);
  const excelInputRef = useRef(null);
  const [showNotification, setShowNotification] = useState(false);
  const [selectedOccasion, setSelectedOccasion] = useState('all');

  const filteredPlates = selectedOccasion === 'all' 
    ? plates 
    : plates.filter(p => p.occasion === selectedOccasion);

  const handleLogoUpload = (e) => {
    if (!selectedItemId) {
      alert('Please select a plate first!');
      return;
    }
    const selectedItem = items.find(i => i.id === selectedItemId);
    if (!selectedItem || selectedItem.type !== 'plate') {
      alert('Logo can only be added to a plate!');
      return;
    }

    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setItemLogo(selectedItemId, reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleExcelUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (evt) => {
        const bstr = evt.target.result;
        const wb = XLSX.read(bstr, { type: 'binary' });
        const wsname = wb.SheetNames[0];
        const ws = wb.Sheets[wsname];
        const data = XLSX.utils.sheet_to_json(ws);
        
        // Expected columns: name, occasion, img, color, material
        const newPlates = data.map((item, index) => ({
          id: `excel-${Date.now()}-${index}`,
          name: item.name || 'Unnamed Plate',
          occasion: (item.occasion || 'casual').toLowerCase(),
          img: item.img || 'https://images.unsplash.com/photo-1616628188506-4bf9f2b8004f?w=600&q=80',
          color: item.color || '#ffffff',
          material: item.material || 'Ceramic'
        }));

        setPlates(prev => [...newPlates, ...prev]);
        alert(`Successfully imported ${newPlates.length} plates from Excel!`);
      };
      reader.readAsBinaryString(file);
    }
  };

  const handlePlateSelect = (plate) => {
    if (selectedItemId) {
      const selectedItem = items.find(i => i.id === selectedItemId);
      if (selectedItem && selectedItem.type === 'plate') {
        updateItemData(selectedItemId, plate);
        return;
      }
    }
    // If no plate selected or another item selected, add a new plate with this design
    addItem('plate', 200, 200, plate);
  };

  const handleSaveDraft = () => {
    saveDraft('My Custom Design');
    setShowNotification(true);
    setTimeout(() => {
      setShowNotification(false);
    }, 3000);
  };

  return (
    <>
      <aside className="sidebar glass-panel">
        
        <div className="sidebar-section">
          <h3><Settings size={18}/> Table Setup</h3>

          <label>Ambience</label>
          <select value={tableConfig.ambience} onChange={(e) => setTableConfig({...tableConfig, ambience: e.target.value})}>
            {mockAmbiences.map(a => <option key={a.id} value={a.id}>{a.label}</option>)}
          </select>
          <p className="hint" style={{ marginTop: '0.5rem', fontSize: '0.75rem', opacity: 0.7 }}>Optimized for a Table for One</p>
        </div>

        <div className="sidebar-section">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
            <h3 style={{ margin: 0 }}><Database size={18}/> Plate Database</h3>
            <button 
              onClick={() => excelInputRef.current.click()} 
              style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--accent-color)', display: 'flex', alignItems: 'center', gap: '4px', fontSize: '0.75rem' }}
              title="Import from Excel"
            >
              <FileSpreadsheet size={16} /> Import
            </button>
          </div>
          
          <input 
            type="file" 
            accept=".xlsx, .xls, .csv" 
            onChange={handleExcelUpload} 
            ref={excelInputRef} 
            style={{ display: 'none' }} 
          />

          <label>Filter by Occasion</label>
          <select value={selectedOccasion} onChange={(e) => setSelectedOccasion(e.target.value)}>
            <option value="all">All Occasions</option>
            {occasions.map(o => <option key={o.id} value={o.id}>{o.name}</option>)}
          </select>
          
          <div className="plate-grid" style={{ marginTop: '10px' }}>
            {filteredPlates.map(plate => (
              <div 
                key={plate.id} 
                className="plate-option" 
                onClick={() => handlePlateSelect(plate)}
                title={plate.name}
              >
                <img src={plate.img} alt={plate.name} />
                <span>{plate.name}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="sidebar-section">
          <h3><PlusSquare size={18}/> Add Items</h3>
          <div className="item-grid">
            {itemTypes.map(item => (
              <button key={item.id} className="item-btn" onClick={() => addItem(item.id)}>
                <span className="item-emoji">{item.emoji}</span>
                <span className="item-label">{item.label}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="sidebar-section">
          <h3><ImageIcon size={18}/> Brand Logo</h3>
          <p className="hint">Select a plate on the table, then upload a logo.</p>
          <input 
            type="file" 
            accept="image/*" 
            onChange={handleLogoUpload} 
            ref={fileInputRef} 
            style={{ display: 'none' }} 
          />
          <button className="upload-btn" onClick={() => fileInputRef.current.click()}>
            Upload Logo
          </button>
        </div>

        <div className="sidebar-footer" style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <button className="generate-btn" onClick={onGenerate} style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
            <Wand2 size={16} /> Generate AI Views
          </button>
          <button 
            className="upload-btn" 
            onClick={handleSaveDraft} 
            style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', background: 'transparent', border: '1px solid var(--border-color)', color: 'var(--text-primary)' }}
          >
            <Save size={16} /> Save as Draft
          </button>
        </div>
      </aside>

      {/* Notification Popup */}
      <div style={{
        position: 'fixed',
        bottom: showNotification ? '40px' : '-100px',
        left: '50%',
        transform: 'translateX(-50%)',
        backgroundColor: '#1a1a1a',
        color: '#fff',
        padding: '16px 24px',
        borderRadius: '8px',
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
        boxShadow: '0 10px 30px rgba(0,0,0,0.15)',
        transition: 'bottom 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
        zIndex: 9999,
        fontFamily: 'var(--font-sans)',
        fontSize: '0.95rem'
      }}>
        <CheckCircle size={20} color="#4ade80" />
        Draft saved successfully! Check your Dashboard.
      </div>
    </>
  );
};

export default Sidebar;

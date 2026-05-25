import React, { createContext, useContext, useState } from 'react';
import { plateDatabase } from '../data/plateDatabase';

const LayoutContext = createContext();

export const useLayout = () => useContext(LayoutContext);

export const LayoutProvider = ({ children }) => {
  const [plates, setPlates] = useState(plateDatabase);
  const [tableConfig, setTableConfig] = useState({
    ambience: 'romantic', // romantic, classic, business, formal, sunset
  });

  const [items, setItems] = useState([]);
  const [selectedItemId, setSelectedItemId] = useState(null);

  // App-wide state
  const [likedDesigns, setLikedDesigns] = useState(['rustic', 'elegant']); // default dummy data
  const [drafts, setDrafts] = useState([
    { id: 'draft-1', name: 'Spring Fling', timestamp: new Date(Date.now() - 86400000).toISOString() }
  ]);
  const [activityLog, setActivityLog] = useState([
    { id: 'act-1', text: 'Saved "Rustic Autumn" table aesthetic.', time: '2 hours ago' },
    { id: 'act-2', text: 'Added Matte Gold Fork to cart.', time: 'Yesterday' }
  ]);

  const addActivity = (text) => {
    setActivityLog(prev => [{ id: Date.now().toString(), text, time: 'Just now' }, ...prev].slice(0, 5));
  };

  const toggleLike = (designId, designName) => {
    setLikedDesigns(prev => {
      if (prev.includes(designId)) {
        addActivity(`Removed "${designName}" from liked designs.`);
        return prev.filter(id => id !== designId);
      } else {
        addActivity(`Saved "${designName}" table aesthetic.`);
        return [...prev, designId];
      }
    });
  };

  const clearTable = () => {
    setItems([]);
    setSelectedItemId(null);
    setTableConfig({ ambience: 'romantic' });
  };

  const saveDraft = (draftName) => {
    const newDraft = {
      id: Date.now().toString(),
      name: draftName || 'Untitled Draft',
      timestamp: new Date().toISOString(),
      config: tableConfig,
      items: items
    };
    setDrafts(prev => [newDraft, ...prev]);
    addActivity(`Saved new layout draft: "${newDraft.name}".`);
    clearTable();
  };

  const loadDraft = (draftId) => {
    const draft = drafts.find(d => d.id === draftId);
    if (draft) {
      setTableConfig(draft.config || { ambience: 'romantic' });
      setItems(draft.items || []);
      setSelectedItemId(null);
    }
  };

  // Add a new item to the table at default or explicit coordinates
  const addItem = (itemType, x = 100, y = 100, initialData = null) => {
    const newItem = {
      id: Date.now().toString(),
      type: itemType,
      x,
      y,
      rotation: 0,
      logoUrl: null,
      logoPos: { x: 50, y: 50 }, // percentage based relative to plate
      data: initialData // Stores specific plate/cutlery details
    };
    setItems((prev) => [...prev, newItem]);
    setSelectedItemId(newItem.id);
  };

  const updateItemData = (id, data) => {
    setItems((prev) => prev.map(item => item.id === id ? { ...item, data } : item));
  };

  const updateItemPosition = (id, newX, newY) => {
    setItems((prev) => prev.map(item => item.id === id ? { ...item, x: newX, y: newY } : item));
  };

  const updateItemRotation = (id, newRotation) => {
    setItems((prev) => prev.map(item => item.id === id ? { ...item, rotation: newRotation } : item));
  };

  const removeItem = (id) => {
    setItems((prev) => prev.filter(item => item.id !== id));
    if (selectedItemId === id) setSelectedItemId(null);
  };

  const setItemLogo = (id, logoUrl) => {
    setItems((prev) => prev.map(item => item.id === id ? { ...item, logoUrl } : item));
  };

  const updateItemLogoPosition = (id, logoX, logoY) => {
    setItems((prev) => prev.map(item => item.id === id ? { ...item, logoPos: { x: logoX, y: logoY } } : item));
  };

  return (
    <LayoutContext.Provider value={{
      tableConfig, setTableConfig,
      plates, setPlates,
      items, addItem, updateItemData, updateItemPosition, updateItemRotation, removeItem,
      selectedItemId, setSelectedItemId, setItemLogo, updateItemLogoPosition,
      likedDesigns, toggleLike,
      drafts, saveDraft, loadDraft,
      clearTable,
      activityLog
    }}>
      {children}
    </LayoutContext.Provider>
  );
};

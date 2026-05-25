import React from 'react';

const PlaceholderPage = ({ title }) => {
  return (
    <div style={{ padding: '2rem', textAlign: 'center', minHeight: '60vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }} className="animate-fade-in">
      <h1 style={{ fontSize: '2rem', marginBottom: '1rem', color: 'var(--accent-color)' }}>{title}</h1>
      <p style={{ color: 'var(--text-secondary)' }}>This page is visually mocked/placeholder.</p>
    </div>
  );
};

export default PlaceholderPage;

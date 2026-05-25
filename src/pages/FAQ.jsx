import React from 'react';
import { NavLink } from 'react-router-dom';
import { ChevronLeft } from 'lucide-react';

const FAQ = () => {
  const faqs = [
    { q: "Can I use my own custom plate designs?", a: "Yes, you can select any plate on the canvas and upload your own brand logo or graphic. It will perfectly overlay onto the item." },
    { q: "How do I save a layout?", a: "Simply click 'Save as Draft' in the customization sidebar. It will be stored securely in your Dashboard." },
    { q: "Where do you source your cutlery?", a: "We partner with premium international suppliers who focus on sustainable, high-quality materials including brushed brass and lead-free crystal." },
    { q: "Can I order a sample set?", a: "Sample sets are available for professional curators. Please reach out via our Contact page to request an evaluation kit." }
  ];

  return (
    <div className="animate-fade-in" style={{ padding: '60px 40px', maxWidth: '800px', margin: '0 auto', color: 'var(--text-primary)' }}>
      <div className="back-nav static-back-nav" style={{ marginBottom: '40px' }}>
        <NavLink to="/"><ChevronLeft size={16} /> Back to Home</NavLink>
      </div>
      <h1 className="serif-font" style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>Frequently Asked Questions</h1>
      <p style={{ color: 'var(--text-secondary)', marginBottom: '3rem' }}>Everything you need to know about DecoTable and our curation tools.</p>
      
      <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
        {faqs.map((faq, idx) => (
          <div key={idx} style={{ paddingBottom: '24px', borderBottom: '1px solid var(--border-color)' }}>
            <h3 style={{ fontSize: '1.1rem', marginBottom: '10px' }}>{faq.q}</h3>
            <p style={{ color: 'var(--text-secondary)', lineHeight: '1.6' }}>{faq.a}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FAQ;

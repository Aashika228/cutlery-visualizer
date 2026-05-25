import React from 'react';
import { NavLink } from 'react-router-dom';
import { ChevronLeft, Mail, Phone, MapPin } from 'lucide-react';

const Contact = () => {
  return (
    <div className="animate-fade-in" style={{ padding: '60px 40px', maxWidth: '800px', margin: '0 auto', color: 'var(--text-primary)' }}>
      <div className="back-nav static-back-nav" style={{ marginBottom: '40px' }}>
        <NavLink to="/"><ChevronLeft size={16} /> Back to Home</NavLink>
      </div>
      <h1 className="serif-font" style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>Get in Touch</h1>
      <p style={{ color: 'var(--text-secondary)', marginBottom: '3rem' }}>Whether you have a question about features, trials, pricing, or anything else, our team is ready to answer all your questions.</p>
      
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '40px' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
          <div style={{ display: 'flex', gap: '15px', alignItems: 'flex-start' }}>
            <Mail size={24} color="var(--accent-color)" />
            <div>
              <h3 style={{ marginBottom: '5px' }}>Email Us</h3>
              <p style={{ color: 'var(--text-secondary)' }}>hello@decotable.com<br/>support@decotable.com</p>
            </div>
          </div>
          <div style={{ display: 'flex', gap: '15px', alignItems: 'flex-start' }}>
            <Phone size={24} color="var(--accent-color)" />
            <div>
              <h3 style={{ marginBottom: '5px' }}>Call Us</h3>
              <p style={{ color: 'var(--text-secondary)' }}>+1 (555) 123-4567<br/>Mon-Fri, 9am - 6pm EST</p>
            </div>
          </div>
          <div style={{ display: 'flex', gap: '15px', alignItems: 'flex-start' }}>
            <MapPin size={24} color="var(--accent-color)" />
            <div>
              <h3 style={{ marginBottom: '5px' }}>Visit Us</h3>
              <p style={{ color: 'var(--text-secondary)' }}>1200 Tablescape Blvd<br/>Design District, NY 10001</p>
            </div>
          </div>
        </div>

        <form style={{ display: 'flex', flexDirection: 'column', gap: '15px' }} onSubmit={(e) => e.preventDefault()}>
          <input type="text" placeholder="Your Name" style={{ padding: '12px', borderRadius: '8px', border: '1px solid var(--border-color)', background: 'transparent', color: 'var(--text-primary)' }} />
          <input type="email" placeholder="Your Email" style={{ padding: '12px', borderRadius: '8px', border: '1px solid var(--border-color)', background: 'transparent', color: 'var(--text-primary)' }} />
          <textarea placeholder="How can we help?" rows="5" style={{ padding: '12px', borderRadius: '8px', border: '1px solid var(--border-color)', background: 'transparent', color: 'var(--text-primary)', resize: 'vertical' }}></textarea>
          <button className="btn-primary" style={{ alignSelf: 'flex-start' }}>Send Message</button>
        </form>
      </div>
    </div>
  );
};

export default Contact;

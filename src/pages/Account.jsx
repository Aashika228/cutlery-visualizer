import React, { useState } from 'react';
import { User, CreditCard, MapPin, Settings } from 'lucide-react';
import './Account.css';

const Account = () => {
  const [activeTab, setActiveTab] = useState('profile');

  return (
    <div className="account-page animate-fade-in">
      <div className="account-container">
        
        <aside className="account-sidebar">
          <div className="user-info">
            <div className="avatar">JD</div>
            <div>
              <h3>Jane Doe</h3>
              <p>jane@example.com</p>
            </div>
          </div>
          
          <nav className="account-nav">
            <button className={activeTab === 'profile' ? 'active' : ''} onClick={() => setActiveTab('profile')}>
              <User size={18} /> Edit Profile
            </button>
            <button className={activeTab === 'payments' ? 'active' : ''} onClick={() => setActiveTab('payments')}>
              <CreditCard size={18} /> Payment Methods
            </button>
            <button className={activeTab === 'addresses' ? 'active' : ''} onClick={() => setActiveTab('addresses')}>
              <MapPin size={18} /> Addresses
            </button>
            <button className={activeTab === 'settings' ? 'active' : ''} onClick={() => setActiveTab('settings')}>
              <Settings size={18} /> Account Settings
            </button>
          </nav>
        </aside>

        <main className="account-content">
          {activeTab === 'profile' && (
            <div className="tab-pane">
              <h2 className="serif-font">Edit Profile</h2>
              <p className="tab-desc">Manage your personal information.</p>
              
              <form className="account-form" onSubmit={e => e.preventDefault()}>
                <div className="form-row">
                  <div className="form-group">
                    <label>First Name</label>
                    <input type="text" defaultValue="Jane" />
                  </div>
                  <div className="form-group">
                    <label>Last Name</label>
                    <input type="text" defaultValue="Doe" />
                  </div>
                </div>
                <div className="form-group">
                  <label>Email Address</label>
                  <input type="email" defaultValue="jane@example.com" />
                </div>
                <button className="save-btn">Save Changes</button>
              </form>
            </div>
          )}

          {activeTab === 'payments' && (
            <div className="tab-pane">
              <h2 className="serif-font">Payment Methods</h2>
              <p className="tab-desc">Manage your saved cards securely.</p>
              <div className="payment-card">
                <div className="card-details">
                  <strong>Visa ending in 4242</strong>
                  <span>Expires 12/26</span>
                </div>
                <button className="delete-btn">Remove</button>
              </div>
              <button className="add-btn">+ Add New Card</button>
            </div>
          )}

          {activeTab === 'addresses' && (
            <div className="tab-pane">
              <h2 className="serif-font">Saved Addresses</h2>
              <p className="tab-desc">Where should we ship your designs?</p>
              <div className="address-card">
                <strong>Home</strong>
                <p>123 Minimalist Way, Suite 400<br/>San Francisco, CA 94105</p>
              </div>
              <button className="add-btn">+ Add New Address</button>
            </div>
          )}

          {activeTab === 'settings' && (
            <div className="tab-pane">
              <h2 className="serif-font">Account Settings</h2>
              <p className="tab-desc">Update your preferences.</p>
              <div className="setting-toggle">
                <span>Email Notifications</span>
                <input type="checkbox" defaultChecked />
              </div>
              <div className="setting-toggle">
                <span>Dark Mode</span>
                <input type="checkbox" />
              </div>
            </div>
          )}
        </main>
        
      </div>
    </div>
  );
};

export default Account;

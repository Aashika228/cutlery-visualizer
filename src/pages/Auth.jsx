import React from 'react';
import './Auth.css';

const Auth = () => {
  return (
    <div className="auth-page animate-fade-in">
      <div className="auth-image">
        <img src="https://images.unsplash.com/photo-1596700806497-28564a2753ac?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Beautiful minimal table setting" />
        <div className="img-overlay">
          <h2 className="serif-font">Welcome back</h2>
          <p>Sign in to access your curated designs.</p>
        </div>
      </div>
      
      <div className="auth-form-container">
        <div className="auth-box">
          <h2 className="serif-font">Sign In</h2>
          <p className="subtitle">Enter your details below to access your account</p>
          
          <form onSubmit={e => e.preventDefault()}>
            <div className="input-group">
              <label>Email Address</label>
              <input type="email" placeholder="hello@example.com" />
            </div>
            
            <div className="input-group">
              <label>Password</label>
              <input type="password" placeholder="••••••••" />
            </div>
            
            <div className="form-actions">
              <label className="checkbox-wrap">
                <input type="checkbox" /> Remember me
              </label>
              <a href="#" className="forgot-link">Forgot password?</a>
            </div>
            
            <button className="auth-btn">Sign In</button>
          </form>
          
          <p className="switch-auth">
            Don't have an account? <a href="#">Create Account</a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Auth;

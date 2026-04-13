import React, { useState, useEffect } from 'react';
import Layout from './Layout';
import './index.css';

// Import global functions from legacy config to ensure they exist on window
import * as legacy from './legacyContent';

function LoginScreen({ onLogin }) {
  return (
    <div id="login-screen">
      <div className="login-card">
        <div className="login-logo-bar">
          <div className="login-logo-icon">WTF</div>
          <div>
            <div className="login-logo-text">Wind Task Force</div>
            <div className="login-logo-sub">Namibia — Information Sharing Platform</div>
          </div>
        </div>
        <div className="login-title">Sign in</div>
        <div className="login-sub">Access is by invitation only. Contact your administrator to request access.</div>
        <div className="form-group">
          <label className="form-label">Email address</label>
          <input className="form-input" type="email" placeholder="you@organisation.com" defaultValue="admin@wtf-namibia.org" />
        </div>
        <div className="form-group">
          <label className="form-label">Password</label>
          <input className="form-input" type="password" placeholder="••••••••" defaultValue="password" />
        </div>
        <button className="btn-primary" onClick={onLogin}>Sign in</button>
        <div className="login-note"><a href="#forgot">Forgot password?</a></div>
        <div className="login-demo-hint">Demo: use any email + password to sign in as Admin</div>
      </div>
    </div>
  );
}

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [, forceUpdate] = useState(0);

  useEffect(() => {
    window.doLogout = () => setIsAuthenticated(false);
    window.doLogin = () => setIsAuthenticated(true);
    
    // Wire up legacy render function to trigger React re-render
    window.render = () => {
      forceUpdate(n => n + 1);
    };
    
    // Map interactive window functions
    Object.keys(legacy).forEach(key => {
      if (typeof legacy[key] === 'function') {
        window[key] = legacy[key];
      }
    });
  }, []);

  return (
    <>
      {isAuthenticated ? (
        <Layout forceUpdate={() => forceUpdate(n => n + 1)} onLogout={() => setIsAuthenticated(false)} />
      ) : (
        <LoginScreen onLogin={() => setIsAuthenticated(true)} />
      )}
      
      {/* MODAL */}
      <div className="modal-overlay" id="modal-overlay" onClick={(e) => { if (e.target === e.currentTarget) window.closeModal(); }}>
        <div className="modal" id="modal">
          <div className="modal-header">
            <div className="modal-title" id="modal-title">Add Item</div>
            <button className="modal-close" onClick={() => window.closeModal()}>×</button>
          </div>
          <div className="modal-body" id="modal-body"></div>
          <div className="modal-footer" id="modal-footer"></div>
        </div>
      </div>
    </>
  );
}

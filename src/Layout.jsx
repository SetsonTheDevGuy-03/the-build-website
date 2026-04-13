import React, { useState } from 'react';
import { store } from './store';
import * as legacy from './legacyContent';
import AdvancedProjects from './AdvancedProjects';

export default function Layout({ onLogout }) {
  const [currentSection, setCurrentSection] = useState(store.currentSection || 'dashboard');
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNav = (section) => {
    store.currentSection = section;
    setCurrentSection(section);
    setMobileOpen(false);
  };

  const renderContent = () => {
    switch (currentSection) {
      case 'dashboard': return <div dangerouslySetInnerHTML={{ __html: legacy.renderDashboard() }} />;
      case 'home': return <div dangerouslySetInnerHTML={{ __html: legacy.renderHome() }} />;
      case 'news': return <div dangerouslySetInnerHTML={{ __html: legacy.renderNews() }} />;
      case 'wind': return <div dangerouslySetInnerHTML={{ __html: legacy.renderWind() }} />;
      case 'projects': return <AdvancedProjects />;
      case 'documents': return <div dangerouslySetInnerHTML={{ __html: legacy.renderDocuments() }} />;
      case 'forum': return <div dangerouslySetInnerHTML={{ __html: legacy.renderForum() }} />;
      case 'calendar': return <div dangerouslySetInnerHTML={{ __html: legacy.renderCalendar() }} />;
      case 'contacts': return <div dangerouslySetInnerHTML={{ __html: legacy.renderContacts() }} />;
      case 'admin': return <div dangerouslySetInnerHTML={{ __html: legacy.renderAdmin() }} />;
      default: return <div dangerouslySetInnerHTML={{ __html: legacy.renderDashboard() }} />;
    }
  };

  const navItems = [
    { id: 'dashboard', title: 'Dashboard', icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></svg> },
    { id: 'home', title: 'Public Home', icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M3 12L12 3l9 9"/><path d="M9 21V12h6v9"/></svg> },
    { id: 'news', title: 'News & Updates', icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M19 3H5a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2V5a2 2 0 00-2-2z"/><path d="M8 7h8M8 11h8M8 15h5"/></svg> },
    { id: 'wind', title: 'Wind Measurement', icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M9.59 4.59A2 2 0 1111 8H2m10.59 11.41A2 2 0 1014 16H2m15.73-8.27A2.5 2.5 0 1119.5 12H2"/></svg> },
    { id: 'projects', title: 'Project Database', icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M22 11.08V12a10 10 0 11-5.93-9.14"/><polyline points="22,4 12,14.01 9,11.01"/></svg> },
    { id: 'documents', title: 'Document Library', icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><polyline points="14,2 14,8 20,8"/></svg> },
    { id: 'forum', title: 'Discussion Forums', icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z"/></svg> },
    { id: 'calendar', title: 'Events Calendar', icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg> },
    { id: 'contacts', title: 'Contact Directory', icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75"/></svg> },
    { id: 'admin', title: 'Admin Panel', icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83-2.83l.06.06A1.65 1.65 0 004.68 15a1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 012.83-2.83l.06.06A1.65 1.65 0 009 4.68a1.65 1.65 0 001-1.51V3a2 2 0 014 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 2.83l-.06.06A1.65 1.65 0 0019.4 9a1.65 1.65 0 001.51 1H21a2 2 0 010 4h-.09a1.65 1.65 0 00-1.51 1z"/></svg> },
  ];

  const pageTitle = navItems.find(n => n.id === currentSection)?.title || currentSection;

  // Add global window function for component dangerouslySetInnerHTML compatibility (components output onClick="showSection('...')")
  window.showSection = handleNav;
  window.doLogout = onLogout;
  window.selectItem = (type, id) => {
    store.selectedItem = { type, id };
    // force update hack since we don't have global state mapped perfectly yet
    setCurrentSection(currentSection + ' '); setTimeout(() => setCurrentSection(currentSection), 0);
  };

  return (
    <div id="app" style={{ display: 'block' }}>
      <div className="app-layout">
        
        {/* SIDEBAR */}
        <div className={`sidebar ${mobileOpen ? 'mobile-open' : ''}`} id="sidebar">
          <div className="sidebar-logo">WTF</div>
          <div className="sidebar-nav">
            {navItems.map(item => (
              <div key={item.id} className={`sidebar-item ${currentSection === item.id ? 'active' : ''}`} onClick={() => handleNav(item.id)} title={item.title}>
                {item.icon}
                <span className="sidebar-tooltip">{item.title}</span>
              </div>
            ))}
          </div>
          <div className="sidebar-bottom">
            <div className="sidebar-avatar" onClick={onLogout}>AD</div>
          </div>
        </div>

        {/* MAIN AREA */}
        <div className="main-area">
          <div className="topbar">
            <button className="mobile-menu-btn" onClick={() => setMobileOpen(!mobileOpen)}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="18" x2="21" y2="18"/></svg>
            </button>
            <div className="topbar-breadcrumb"><span>{pageTitle}</span></div>
            <div className="topbar-search">
              <svg className="search-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
              <input type="text" placeholder="Search platform…" />
            </div>
            <div className="topbar-right">
              <div className="topbar-notif">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9M13.73 21a2 2 0 01-3.46 0"/></svg>
                <div className="notif-badge"></div>
              </div>
              <div className="topbar-user">
                <div className="topbar-user-avatar">AD</div>
                <div className="topbar-user-info">
                  <div className="topbar-user-name">Admin User</div>
                  <div className="topbar-user-role">Organisation admin</div>
                </div>
              </div>
            </div>
          </div>

          <div className="content-area" id="content-area">
            {renderContent()}
          </div>
        </div>
      </div>
    </div>
  );
}

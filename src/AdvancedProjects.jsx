import React, { useState } from 'react';
import { store } from './store';
import './advanced-projects.css';

export default function AdvancedProjects() {
  const [selectedProjectId, setSelectedProjectId] = useState(null);
  const [activeTab, setActiveTab] = useState('Overview');

  const selectedProject = store.projects.find(p => p.id === selectedProjectId);

  // --- DASHBOARD VIEW ---
  if (!selectedProject) {
    const activeProjects = store.projects.filter(p => p.status === 'In Progress').length;
    const completedProjects = store.projects.filter(p => p.status === 'Completed').length;
    const totalProjects = store.projects.length;

    return (
      <div className="ap-container">
        <div className="ap-header">
          <div>
            <div className="ap-header-title">Dashboard</div>
          </div>
          <div style={{ display: 'flex', gap: '8px' }}>
            <span className="badge badge-public">Projects Overview</span>
          </div>
        </div>

        <div className="ap-dashboard-top">
          {/* Projects Summary */}
          <div className="ap-card">
            <div className="ap-card-title">Projects Summary</div>
            <div className="ap-donut">
              <div className="ap-donut-svg">
                <svg viewBox="0 0 100 100" width="100%" height="100%">
                  <circle cx="50" cy="50" r="40" fill="none" stroke="var(--bg)" strokeWidth="12" />
                  <circle cx="50" cy="50" r="40" fill="none" stroke="var(--primary)" strokeWidth="12" strokeDasharray="160 251" strokeDashoffset="-20" strokeLinecap="round" />
                  <circle cx="50" cy="50" r="40" fill="none" stroke="var(--success)" strokeWidth="12" strokeDasharray="60 251" strokeDashoffset="-190" strokeLinecap="round" />
                </svg>
                <div className="ap-donut-center">
                  <div className="ap-donut-val">{totalProjects}</div>
                  <div className="ap-donut-lbl">Projects</div>
                </div>
              </div>
              <div className="ap-legend">
                <div className="ap-legend-item">
                  <div style={{ display: 'flex', alignItems: 'center' }}>
                    <div className="ap-legend-dot" style={{ background: 'var(--primary)' }}></div> In Progress
                  </div>
                  <div>{activeProjects}</div>
                </div>
                <div className="ap-legend-item">
                  <div style={{ display: 'flex', alignItems: 'center' }}>
                    <div className="ap-legend-dot" style={{ background: 'var(--success)' }}></div> Completed
                  </div>
                  <div>{completedProjects}</div>
                </div>
                <div className="ap-legend-item">
                  <div style={{ display: 'flex', alignItems: 'center' }}>
                    <div className="ap-legend-dot" style={{ background: 'var(--border)' }}></div> Planned
                  </div>
                  <div>{totalProjects - activeProjects - completedProjects}</div>
                </div>
              </div>
            </div>
          </div>

          {/* Events */}
          <div className="ap-card">
            <div className="ap-card-title">Events <span>View all</span></div>
            <div className="ap-events-grid">
              <div>
                <div className="ap-stat-num">3</div>
                <div className="ap-stat-lbl">This week</div>
              </div>
              <div>
                <div className="ap-stat-num">13</div>
                <div className="ap-stat-lbl">This month</div>
              </div>
              <div>
                <div className="ap-stat-num">8</div>
                <div className="ap-stat-lbl">Upcoming</div>
              </div>
            </div>
            <div className="ap-event-btn-row">
              <div className="ap-event-btn active">Project events</div>
              <div className="ap-event-btn">Verification</div>
            </div>
          </div>

          {/* Emission Reduction (Placeholder based on Upstream images) */}
          <div className="ap-card">
            <div className="ap-card-title">Emission Reduction</div>
            <div style={{ display: 'flex', gap: '20px', marginBottom: '16px' }}>
              <div>
                <div style={{ fontSize: '16px', fontWeight: '700' }}>322.000 tonnes</div>
                <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>Cumulative ERs</div>
              </div>
              <div>
                <div style={{ fontSize: '16px', fontWeight: '700' }}>82.000 tonnes</div>
                <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>This year</div>
              </div>
            </div>
            <div style={{ flex: 1, display: 'flex', alignItems: 'flex-end', gap: '10px' }}>
              {/* Static Bar Chart */}
              <div style={{ width: '40px', height: '60%', background: '#FCD34D', borderRadius: '4px 4px 0 0' }}></div>
              <div style={{ width: '40px', height: '90%', background: '#FCD34D', borderRadius: '4px 4px 0 0' }}></div>
              <div style={{ width: '40px', height: '80%', background: '#FCD34D', borderRadius: '4px 4px 0 0' }}></div>
              <div style={{ width: '40px', height: '40%', background: '#FEF3C7', borderRadius: '4px 4px 0 0' }}></div>
              <div style={{ width: '40px', height: '100%', background: '#FCD34D', borderRadius: '4px 4px 0 0' }}></div>
              <div style={{ width: '40px', height: '70%', background: '#FEF3C7', borderRadius: '4px 4px 0 0' }}></div>
            </div>
          </div>
        </div>

        {/* Project List */}
        <div className="ap-projects-section">
          <div className="ap-tabs">
            <div className="ap-tab active">All projects</div>
            <div className="ap-tab">Active</div>
            <div className="ap-tab">Validation</div>
            <div className="ap-tab">Completed</div>
          </div>
          
          <div className="ap-projects-grid">
            {store.projects.map(p => (
              <div className="ap-project-card" key={p.id} onClick={() => setSelectedProjectId(p.id)}>
                <div className="ap-project-img">
                  {/* Decorative project background */}
                  <svg width="100%" height="100%" preserveAspectRatio="none">
                    <rect width="100%" height="100%" fill="var(--primary-pale)" />
                    <path d="M0,80 Q50,20 100,80 T200,80 L200,120 L0,120 Z" fill="rgba(0,119,200,0.1)" />
                  </svg>
                  <div className="ap-project-status">{p.status}</div>
                </div>
                <div className="ap-project-info">
                  <div className="ap-project-name">{p.name}</div>
                  <div className="ap-project-meta">
                    <span>{p.capacity}</span>
                    <span>{p.region.split(',')[0]}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // --- DETAIL VIEW ---
  const detailTabs = ['Activity', 'Inventory', 'Events', 'Documents', 'Photos', 'Reports', 'Overview'];

  return (
    <div className="ap-container">
      <div className="ap-detail-header">
        <div className="ap-detail-header-bg">
           {/* Fallback pattern */}
           <svg width="100%" height="100%" preserveAspectRatio="none">
             <rect width="100%" height="100%" fill="var(--primary-mid)" />
             <path d="M0,150 L300,50 L600,100 L1000,0 L1000,220 L0,220 Z" fill="rgba(0,0,0,0.2)" />
           </svg>
        </div>
        <div className="ap-detail-header-content">
          <div className="ap-detail-breadcrumbs" onClick={() => setSelectedProjectId(null)}>
            ← Dashboard / {selectedProject.name}
          </div>
          <div className="ap-detail-title-card">
            <div className="ap-detail-title">{selectedProject.name}</div>
            <div className="ap-detail-meta-row">
              <span className="badge badge-progress">{selectedProject.status}</span>
              <div className="ap-meta-item">
                <span className="ap-meta-val">{selectedProject.id * 1024}</span>
                <span className="ap-meta-lbl">Registry ID</span>
              </div>
              <div className="ap-meta-item">
                <span className="ap-meta-val">{selectedProject.capacity}</span>
                <span className="ap-meta-lbl">Capacity</span>
              </div>
              <div className="ap-meta-item">
                <span className="ap-meta-val">{selectedProject.region}</span>
                <span className="ap-meta-lbl">Location</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="ap-tabs">
        {detailTabs.map(t => (
          <div 
            key={t} 
            className={`ap-tab ${activeTab === t ? 'active' : ''}`}
            onClick={() => setActiveTab(t)}
          >
            {t}
          </div>
        ))}
      </div>

      <div className="ap-detail-layout">
        <div className="ap-detail-main">
          {activeTab === 'Overview' ? (
            <>
              <div className="ap-section-card">
                <div className="ap-section-title">Description <span className="ap-section-action">+ Add</span></div>
                <div style={{ color: 'var(--text-muted)', lineHeight: '1.6' }}>
                  {selectedProject.summary}
                </div>
              </div>

              <div className="ap-section-card">
                <div className="ap-section-title">Milestones / Periods <span className="ap-section-action">+ Add</span></div>
                {selectedProject.milestones.map((m, i) => (
                  <div className="ap-accordion" key={i}>
                    <div className="ap-accordion-head">
                      <span>{i + 1}. {m.title}</span>
                      <span className={`badge ${m.status==='completed'?'badge-completed':m.status==='progress'?'badge-progress':'badge-planned'}`}>{m.status}</span>
                    </div>
                    <div className="ap-accordion-body">
                      <div className="ap-accordion-row">
                        <span style={{ color: 'var(--text-muted)' }}>Target Date</span>
                        <strong>{m.date}</strong>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Map Placeholder */}
              <div className="ap-section-card">
                <div className="ap-section-title">Location: {selectedProject.region}</div>
                <div style={{ height: '240px', background: '#E5E7EB', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', overflow: 'hidden' }}>
                    <svg viewBox="0 0 800 400" width="100%" height="100%">
                        <rect x="0" y="0" width="800" height="400" fill="#EAF3DE" />
                        <path d="M200,100 Q400,0 600,200 T800,150 L800,400 L0,400 Z" fill="#D1E2C4" />
                    </svg>
                    <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', background: 'var(--text)', color: 'white', padding: '6px 12px', borderRadius: '20px', fontSize: '13px', fontWeight: '600' }}>
                        ● {selectedProject.region.split(',')[0]}
                    </div>
                </div>
              </div>
            </>
          ) : (
            <div className="ap-section-card">
              <div style={{ padding: '60px', textAlign: 'center', color: 'var(--text-muted)' }}>
                {activeTab} content will be displayed here.
              </div>
            </div>
          )}
        </div>

        <div className="ap-detail-sidebar">
          {/* Photos Stack */}
          <div className="ap-side-card">
            <div className="ap-side-card-imgs">
               <div className="ap-side-stack">
                 <div className="ap-side-stack-img" style={{ width: '90%', height: '100%', top: '-8px', left: '5%', zIndex: 1 }}></div>
                 <div className="ap-side-stack-img" style={{ width: '96%', height: '100%', top: '-4px', left: '2%', zIndex: 2 }}></div>
                 <div className="ap-side-stack-img" style={{ width: '100%', height: '100%', top: '0', left: '0', zIndex: 3, background: 'var(--primary-pale)' }}></div>
               </div>
            </div>
            <div className="ap-side-card-info">
              <div>
                <div className="ap-side-card-title">Photos</div>
                <div className="ap-side-card-sub">12 files</div>
              </div>
              <div style={{ color: 'var(--text-muted)' }}>›</div>
            </div>
          </div>

          {/* Documents Stack */}
          <div className="ap-side-card">
            <div className="ap-side-card-imgs">
               <div className="ap-side-stack">
                 <div className="ap-side-stack-img" style={{ width: '80%', height: '100%', top: '-10px', left: '10%', zIndex: 1, border: '1px solid #ddd' }}></div>
                 <div className="ap-side-stack-img" style={{ width: '90%', height: '100%', top: '-5px', left: '5%', zIndex: 2, border: '1px solid #ddd' }}></div>
                 <div className="ap-side-stack-img" style={{ width: '100%', height: '100%', top: '0', left: '0', zIndex: 3, background: 'white', border: '1px solid #ddd', padding: '4px' }}>
                    <div style={{ width: '40%', height: '4px', background: '#ccc', marginBottom: '6px' }}></div>
                    <div style={{ width: '80%', height: '2px', background: '#eee', marginBottom: '4px' }}></div>
                    <div style={{ width: '70%', height: '2px', background: '#eee', marginBottom: '4px' }}></div>
                 </div>
               </div>
            </div>
            <div className="ap-side-card-info">
              <div>
                <div className="ap-side-card-title">Documents</div>
                <div className="ap-side-card-sub">24 files</div>
              </div>
              <div style={{ color: 'var(--text-muted)' }}>›</div>
            </div>
          </div>

          {/* Reports Stack */}
          <div className="ap-side-card">
            <div className="ap-side-card-imgs">
               <div className="ap-side-stack">
                 <div className="ap-side-stack-img" style={{ width: '100%', height: '100%', top: '0', left: '0', zIndex: 3, background: 'var(--primary)', color: 'white', padding: '6px', fontSize: '10px', fontWeight: '700' }}>
                    ANNUAL REPORT 2025
                 </div>
               </div>
            </div>
            <div className="ap-side-card-info">
              <div>
                <div className="ap-side-card-title">Reports</div>
                <div className="ap-side-card-sub">3 files</div>
              </div>
              <div style={{ color: 'var(--text-muted)' }}>›</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

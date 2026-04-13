import { store } from './store';
// Removed manual exports to prevent duplication.
export function renderDashboard() {
  return `
  <div class="section-hero">
    <div class="section-hero-label">Overview</div>
    <div style="display:flex;align-items:baseline;gap:10px">
      <div class="section-hero-title">Member Dashboard</div>
    </div>
    <div class="section-hero-sub">Wind Task Force of Namibia — Information Sharing Platform</div>
  </div>
  <div class="dashboard-grid">
    <div class="stat-card"><div class="stat-label">Active Projects</div><div class="stat-value">${store.projects.length}</div><div class="stat-sub">wind & hydrogen projects tracked</div></div>
    <div class="stat-card"><div class="stat-label">Documents</div><div class="stat-value">${store.documents.length}</div><div class="stat-sub">in the library</div></div>
    <div class="stat-card"><div class="stat-label">Members</div><div class="stat-value">${store.users.length}</div><div class="stat-sub">across ${[...new Set(store.users.map(u=>u.group))].length} stakeholder groups</div></div>
    <div class="stat-card"><div class="stat-label">Forum Posts</div><div class="stat-value">${store.forumPosts.length}</div><div class="stat-sub">active discussions</div></div>
  </div>
  <div style="display:grid;grid-template-columns:1fr 1fr;gap:20px;padding:0 20px 20px">
    <div style="background:white;border-radius:12px;border:1px solid var(--border);padding:20px">
      <div style="font-size:15px;font-weight:600;margin-bottom:16px">Recent News</div>
      ${store.news.slice(0,3).map(n=>`
        <div style="padding:10px 0;border-bottom:1px solid var(--border);cursor:pointer" onclick="showSection('news')">
          <div style="font-size:11px;color:var(--primary-light);text-transform:uppercase;letter-spacing:.5px;margin-bottom:3px">${n.category}</div>
          <div style="font-size:13px;font-weight:500">${n.title}</div>
          <div style="font-size:11px;color:var(--text-muted)">${n.date}</div>
        </div>`).join('')}
    </div>
    <div style="background:white;border-radius:12px;border:1px solid var(--border);padding:20px">
      <div style="font-size:15px;font-weight:600;margin-bottom:16px">Upcoming Events</div>
      ${store.events.slice(0,3).map(e=>`
        <div style="display:flex;align-items:center;gap:12px;padding:10px 0;border-bottom:1px solid var(--border)">
          <div style="background:var(--primary-pale);border-radius:8px;padding:6px 10px;text-align:center;min-width:44px">
            <div style="font-size:10px;color:var(--primary);text-transform:uppercase;font-weight:600">${e.date.slice(5,7) === '04' ? 'APR' : 'MAY'}</div>
            <div style="font-size:16px;font-weight:700;color:var(--primary)">${e.date.slice(8)}</div>
          </div>
          <div><div style="font-size:13px;font-weight:500">${e.title}</div><div style="font-size:11px;color:var(--text-muted)">${e.location}</div></div>
        </div>`).join('')}
    </div>
  </div>`;
}

// ── HOME (PUBLIC) ──
export function renderHome() {
  return `
  <div class="public-nav">
    <div class="pub-nav-logo">WTF Namibia</div>
    <div class="pub-nav-links">
      <div class="pub-nav-link">Home</div>
      <div class="pub-nav-link">About WTF</div>
      <div class="pub-nav-link">News</div>
      <div class="pub-nav-wind" onclick="showSection('wind')">&#127756; Wind Measurement</div>
    </div>
    <div class="pub-nav-login" onclick="doLogout()">Sign in</div>
  </div>
  <div class="home-hero">
    <div class="home-hero-tag">Wind Task Force — Namibia</div>
    <div class="home-hero-title">Coordinating Namibia's Wind Energy Future</div>
    <div class="home-hero-sub">A multi-stakeholder knowledge hub for government, development partners, technical institutions, and private sector actors driving wind energy development in Namibia.</div>
    <div class="home-hero-cta">
      <button class="cta-wind" onclick="showSection('wind')">Wind Measurement Activities</button>
      <button class="cta-member" onclick="doLogout()">Member Login</button>
    </div>
  </div>

  <div class="home-wind-banner" onclick="showSection('wind')">
    <div class="home-wind-icon">
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="1.8"><path d="M9.59 4.59A2 2 0 1111 8H2m10.59 11.41A2 2 0 1014 16H2m15.73-8.27A2.5 2.5 0 1119.5 12H2"/></svg>
    </div>
    <div class="home-wind-text">
      <h3>Wind Measurement Activities in Namibia</h3>
      <p>Explore current wind measurement campaigns, historical data, and resources feeding into the Namibia Wind Atlas.</p>
    </div>
    <div class="home-wind-arrow">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12,5 19,12 12,19"/></svg>
    </div>
  </div>

  <div class="home-grid">
    ${[
      {icon:'📁',bg:'#EEF2FF',title:'Document Library',sub:'Access policy documents, reports, and technical resources'},
      {icon:'📊',bg:'#EAF3DE',title:'Project Database',sub:'Track wind and green hydrogen projects across Namibia'},
      {icon:'💬',bg:'#E6F1FB',title:'Discussion Forums',sub:'Member discussions on policy, data, and coordination'},
      {icon:'📅',bg:'#FEF3C7',title:'Events Calendar',sub:'WTF meetings, workshops, and sector conferences'},
    ].map(c=>`
      <div class="home-card" onclick="doLogout()">
        <div class="home-card-icon" style="background:${c.bg}">${c.icon}</div>
        <div class="home-card-title">${c.title}</div>
        <div class="home-card-sub">${c.sub}</div>
      </div>`).join('')}
  </div>

  <div class="home-news">
    <h2>Latest Updates</h2>
    ${store.news.filter(n=>n.visibility==='Public').map(n=>`
      <div class="news-item">
        <div class="news-cat">${n.category}</div>
        <div class="news-title">${n.title}</div>
        <div class="news-date">${n.date}</div>
      </div>`).join('')}
  </div>

  <div class="logo-bar">
    <div style="font-size:12px;color:var(--text-muted);margin-right:8px">Supported by:</div>
    <div class="logo-pill logo-eu">&#127466;&#127482; Co-funded by the European Union</div>
    <div class="logo-pill logo-giz">GIZ / GET.transform</div>
    <div class="logo-pill">Global Gateway</div>
    <div class="logo-pill">Danish Energy Agency</div>
    <div class="logo-pill">MIME Namibia</div>
  </div>`;
}

// ── NEWS ──
export function renderNews() {
  const sel = store.selectedItem;
  return `
  <div class="section-hero">
    <div class="section-hero-label">Platform</div>
    <div style="display:flex;align-items:baseline;gap:10px">
      <div class="section-hero-title">News & Updates</div>
      <div class="section-hero-count">${store.news.length}</div>
    </div>
  </div>
  <div class="panels">
    <div class="list-panel">
      <div class="list-toolbar">
        <div class="list-search-wrap">
          <svg class="list-search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
          <input class="list-search" placeholder="Search news…">
        </div>
        <button class="btn-create" onclick="openAddNews()">+ New</button>
      </div>
      <div class="list-items">
        ${store.news.map(n=>`
          <div class="list-item ${sel&&sel.id===n.id&&sel.type==='news'?'selected':''}" onclick="selectItem('news',${n.id})">
            <div style="font-size:11px;color:var(--primary-light);text-transform:uppercase;letter-spacing:.5px;margin-bottom:4px">${n.category}</div>
            <div class="list-item-title">${n.title}</div>
            <div class="list-item-meta">
              <span class="badge ${n.visibility==='Public'?'badge-public':'badge-members'}">${n.visibility}</span>
              <span class="list-item-date">${n.date}</span>
            </div>
          </div>`).join('')}
      </div>
    </div>
    <div class="detail-panel">
      ${sel&&sel.type==='news' ? renderNewsDetail(store.news.find(n=>n.id===sel.id)) : '<div class="detail-empty">Select an article to read</div>'}
    </div>
  </div>`;
}

export function renderNewsDetail(n) {
  if (!n) return '';
  return `
  <div class="detail-card">
    <div class="detail-header">
      <div class="detail-header-row">
        <div class="detail-title">${n.title}</div>
        <div style="display:flex;gap:6px">
          <button class="edit-btn" onclick="openEditNews(${n.id})">✎ Edit</button>
          <button class="btn-danger" onclick="deleteNews(${n.id})">Delete</button>
        </div>
      </div>
      <div class="detail-badges">
        <span class="badge ${n.category==='Announcement'?'badge-announcement':'badge-sector'}">${n.category}</span>
        <span class="badge ${n.visibility==='Public'?'badge-public':'badge-members'}">${n.visibility}</span>
      </div>
    </div>
    <div class="detail-meta-grid">
      <div class="detail-meta-cell"><div class="detail-meta-label">Published</div><div class="detail-meta-value">${n.date}</div></div>
      <div class="detail-meta-cell"><div class="detail-meta-label">Category</div><div class="detail-meta-value">${n.category}</div></div>
      <div class="detail-meta-cell"><div class="detail-meta-label">Visibility</div><div class="detail-meta-value">${n.visibility}</div></div>
    </div>
    <div class="detail-section"><div class="detail-body">${n.body}</div></div>
  </div>`;
}

// ── WIND MEASUREMENT ──
export function renderWind() {
  const sel = store.selectedItem;
  const subs = [
    { id:'current', title:'Current Wind Measurement Data', badge:'Live Data' },
    { id:'atlas', title:'Development of Wind Atlas for Namibia', badge:'In Progress' },
    { id:'generation', title:'Wind Generation in Namibia (MW)', badge:'Statistics' },
    { id:'business', title:'Wind Business Activities in SADC', badge:'Regional' },
    { id:'history', title:'Historical Context & NWRAP', badge:'Archive' },
  ];
  const selSub = sel&&sel.type==='wind' ? subs.find(s=>s.id===sel.id) : null;
  return `
  <div class="section-hero" style="background:linear-gradient(135deg,#003B7A 0%,#0077C8 60%,#00A0DC 100%)">
    <div class="section-hero-label">Public Section — HIGH PRIORITY</div>
    <div class="section-hero-title">Wind Measurement Activities</div>
    <div class="section-hero-sub">Namibia's national wind resource assessment — feeding into the Wind Atlas for Namibia</div>
  </div>
  <div class="panels">
    <div class="list-panel">
      <div class="list-toolbar" style="padding:14px 16px">
        <div style="font-size:13px;color:var(--text-muted)">5 sections</div>
      </div>
      <div class="list-items">
        ${subs.map(s=>`
          <div class="list-item ${selSub&&selSub.id===s.id?'selected':''}" onclick="selectItem('wind','${s.id}')">
            <div class="list-item-title">${s.title}</div>
            <div class="list-item-meta"><span class="badge badge-public">${s.badge}</span></div>
          </div>`).join('')}
      </div>
    </div>
    <div class="detail-panel">
      ${selSub ? renderWindDetail(selSub.id) : '<div class="detail-empty">Select a section to explore</div>'}
    </div>
  </div>`;
}

export function renderWindDetail(id) {
  if (id === 'current') return `
  <div class="detail-card">
    <div class="detail-header"><div class="detail-title">Current Wind Measurement Data in Namibia</div><div class="detail-badges"><span class="badge badge-active">Live Campaigns</span></div></div>
    <div class="detail-section">
      <div class="detail-section-title" style="margin-bottom:14px">Ongoing Measurement Campaigns</div>
      ${[
        {org:'InnoVent / InnoSun Energy', loc:'Lüderitz (Diaz Wind Farm)', notes:'Commissioned Jul 2025 — ~5,000 full-load hours/yr'},
        {org:'Hyphen Hydrogen Energy', loc:'Tsau //Khaeb National Park', notes:'11×120m masts, 3 GW green hydrogen project, 13% complete'},
        {org:'Namdeb / Envusa Energy', loc:'45km N of Oranjemund', notes:'34 MW facility targeting 50% of Namdeb\'s electricity'},
        {org:'NGH2P', loc:'Tsau //Khaeb', notes:'N$50M campaign, launched Q1 2025'},
        {org:'World Bank / NRESC', loc:'Tsau //Khaeb', notes:'Contract signed March 2025'},
      ].map(r=>`
        <div style="padding:12px;background:var(--bg);border-radius:10px;margin-bottom:10px">
          <div style="font-size:14px;font-weight:500">${r.org}</div>
          <div style="font-size:12px;color:var(--primary-light)">&#128205; ${r.loc}</div>
          <div style="font-size:12px;color:var(--text-muted);margin-top:4px">${r.notes}</div>
        </div>`).join('')}
    </div>
  </div>`;
  if (id === 'atlas') return `
  <div class="detail-card">
    <div class="detail-header"><div class="detail-title">Development of Wind Atlas for Namibia</div><div class="detail-badges"><span class="badge badge-progress">In Progress</span></div></div>
    <div class="detail-section">
      <div class="detail-body">Namibia's Wind Atlas will compile and synthesise wind resource data from all measurement campaigns into a nationally consistent resource assessment tool. The atlas will support planning for wind farms, green hydrogen facilities, and national electricity planning.</div>
    </div>
    <div class="detail-section" style="border-top:1px solid var(--border)">
      <div class="detail-section-title" style="margin-bottom:14px">Key Wind Resource Data</div>
      <table class="wind-table">
        <thead><tr><th>Location</th><th>Wind Potential (50m)</th><th>Notes</th></tr></thead>
        <tbody>
          <tr><td>Lüderitz Area</td><td>4,936 kWh/m²/a</td><td>Up to 60% capacity factor</td></tr>
          <tr><td>Walvis Bay Area</td><td>3,047 kWh/m²/a</td><td>—</td></tr>
          <tr><td>Coastal Regions</td><td>Avg >7 m/s</td><td>Some sites >8 m/s</td></tr>
          <tr><td>Interior Regions</td><td>Variable</td><td>Viable inland sites identified by NWRAP</td></tr>
        </tbody>
      </table>
    </div>
  </div>`;
  if (id === 'generation') return `
  <div class="detail-card">
    <div class="detail-header"><div class="detail-title">Wind Generation in Namibia (MW)</div><div class="detail-badges"><span class="badge badge-public">Statistics</span></div></div>
    <div class="detail-section">
      <div style="display:grid;grid-template-columns:repeat(2,1fr);gap:16px;margin-bottom:20px">
        <div style="background:var(--primary-pale);border-radius:10px;padding:18px"><div style="font-size:11px;color:var(--primary);text-transform:uppercase;font-weight:600">Operational Capacity</div><div style="font-size:28px;font-weight:700;color:var(--primary);margin-top:6px">56 MW</div><div style="font-size:12px;color:var(--text-muted)">Ombepo (6 MW) + Diaz (44 MW) + others</div></div>
        <div style="background:#EAF3DE;border-radius:10px;padding:18px"><div style="font-size:11px;color:var(--success);text-transform:uppercase;font-weight:600">Pipeline (2026+)</div><div style="font-size:28px;font-weight:700;color:var(--success);margin-top:6px">>5 GW</div><div style="font-size:12px;color:var(--text-muted)">Hyphen, Cerim, Daures, others</div></div>
      </div>
      <div class="detail-body">Namibia's installed wind capacity has grown from 6 MW (Ombepo, InnoVent) to 56 MW with the commissioning of the Diaz Wind Farm in July 2025. A further 50 MW (Cerim Lüderitz) is expected to reach commercial operations by end 2025. The pipeline represents a transformational scale-up driven by green hydrogen export ambitions.</div>
    </div>
  </div>`;
  if (id === 'business') return `
  <div class="detail-card">
    <div class="detail-header"><div class="detail-title">Wind Business Activities in SADC</div><div class="detail-badges"><span class="badge badge-public">Regional</span></div></div>
    <div class="detail-section">
      <div class="detail-body">Namibia is emerging as the primary hub for wind energy and green hydrogen in the Southern African Development Community (SADC). Key regional dynamics include cross-border power trading via the Southern African Power Pool (SAPP) and Namibia's positioning as a green hydrogen exporter to Europe.</div>
      <div style="margin-top:16px">
        ${[
          {country:'Namibia',status:'Leading — 3+ GW in development'},
          {country:'South Africa',status:'REIPPPP programme — 3.4 GW wind operational'},
          {country:'Botswana',status:'Early stage — feasibility studies'},
          {country:'Mozambique',status:'Small scale — coastal feasibility'},
        ].map(r=>`
          <div style="display:flex;align-items:center;gap:14px;padding:11px 0;border-bottom:1px solid var(--border)">
            <div style="font-size:14px;font-weight:500;width:120px">${r.country}</div>
            <div style="font-size:13px;color:var(--text-muted)">${r.status}</div>
          </div>`).join('')}
      </div>
    </div>
  </div>`;
  if (id === 'history') return `
  <div class="detail-card">
    <div class="detail-header"><div class="detail-title">Historical Context & NWRAP</div><div class="detail-badges"><span class="badge badge-members">Archive</span></div></div>
    <div class="detail-section">
      <div class="milestone-list">
        ${[
          {year:'1993–1998',title:'Ministry of Mines & Energy / GTZ Early Programmes',desc:'First systematic wind assessment. Stations at Walvis Bay and Lüderitz established 1996.'},
          {year:'2008',title:'NWRAP Launched',desc:'National Wind Resource Assessment Project — 11 tall meteorological masts across Namibia\'s key wind resource areas.'},
          {year:'2012',title:'NWRAP Masts Operational',desc:'Masts measuring at up to 120m height. Collaborative effort: NUST, Gobabeb, MTC, NamPower.'},
          {year:'2020',title:'Namdeb Wind Measurement',desc:'Namdeb installs measurement masts 45 km north of Oranjemund.'},
          {year:'2023',title:'Diaz Construction Begins',desc:'InnoVent commences construction of 44 MW Diaz Wind Farm near Lüderitz.'},
          {year:'2024',title:'Hyphen Met Masts Inaugurated',desc:'President Mbumba inaugurates 11×120m masts at Tsau //Khaeb for 3 GW hydrogen project.'},
          {year:'2025',title:'Diaz Commissioned',desc:'Diaz Wind Farm commissioned July 2025. NGH2P launches N$50M measurement campaign.'},
        ].map(m=>`
          <div style="display:flex;gap:16px;padding:12px 0;border-bottom:1px solid var(--border)">
            <div style="font-size:12px;font-weight:600;color:var(--primary);min-width:60px">${m.year}</div>
            <div><div style="font-size:13px;font-weight:500;margin-bottom:2px">${m.title}</div><div style="font-size:12px;color:var(--text-muted)">${m.desc}</div></div>
          </div>`).join('')}
      </div>
    </div>
  </div>`;
}

// ── PROJECTS ──
export function renderProjects() {
  const sel = store.selectedItem;
  const statusBadge = s => s==='Completed'?'badge-completed':s==='In Progress'?'badge-progress':'badge-planned';
  return `
  <div class="section-hero">
    <div class="section-hero-label">Members</div>
    <div style="display:flex;align-items:baseline;gap:10px">
      <div class="section-hero-title">Project Database</div>
      <div class="section-hero-count">${store.projects.length}</div>
    </div>
  </div>
  <div class="panels">
    <div class="list-panel">
      <div class="list-toolbar">
        <div class="list-search-wrap">
          <svg class="list-search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
          <input class="list-search" placeholder="Search projects…">
        </div>
        <button class="btn-create" onclick="openAddProject()">+ New</button>
      </div>
      <div class="list-items">
        ${store.projects.map(p=>`
          <div class="list-item ${sel&&sel.id===p.id&&sel.type==='project'?'selected':''}" onclick="selectItem('project',${p.id})">
            <div class="list-item-title">${p.name}</div>
            <div class="list-item-sub">&#128205; ${p.region}</div>
            <div class="list-item-meta">
              <span class="badge ${statusBadge(p.status)}">${p.status}</span>
              <span class="list-item-date">${p.capacity}</span>
            </div>
          </div>`).join('')}
      </div>
    </div>
    <div class="detail-panel">
      ${sel&&sel.type==='project' ? renderProjectDetail(store.projects.find(p=>p.id===sel.id)) : '<div class="detail-empty">Select a project to view details</div>'}
    </div>
  </div>`;
}

export function renderProjectDetail(p) {
  if (!p) return '';
  const dotClass = s => s==='completed'?'dot-completed':s==='progress'?'dot-progress':'dot-planned';
  return `
  <div class="detail-card">
    <div class="detail-header">
      <div class="detail-header-row">
        <div class="detail-title">${p.name}</div>
        <div style="display:flex;gap:6px">
          <button class="edit-btn" onclick="openEditProject(${p.id})">✎ Edit</button>
          <button class="btn-danger" onclick="deleteProject(${p.id})">Delete</button>
        </div>
      </div>
      <div class="detail-badges">
        <span class="badge ${p.status==='Completed'?'badge-completed':p.status==='In Progress'?'badge-progress':'badge-planned'}">${p.status}</span>
      </div>
    </div>
    <div class="detail-meta-grid">
      <div class="detail-meta-cell"><div class="detail-meta-label">Owner</div><div class="detail-meta-value" style="font-size:13px">${p.owner}</div></div>
      <div class="detail-meta-cell"><div class="detail-meta-label">Region</div><div class="detail-meta-value" style="font-size:13px">${p.region}</div></div>
      <div class="detail-meta-cell"><div class="detail-meta-label">Capacity</div><div class="detail-meta-value">${p.capacity}</div></div>
    </div>
    <div class="detail-section">
      <div class="detail-section-header"><div class="detail-section-title">Description</div><button class="edit-btn" onclick="openEditProject(${p.id})">✎ Edit</button></div>
      <div class="detail-body">${p.summary}</div>
    </div>
    <div class="detail-section" style="border-top:1px solid var(--border)">
      <div class="detail-section-title" style="margin-bottom:14px">Milestones</div>
      <div class="milestone-list">
        ${p.milestones.map(m=>`
          <div class="milestone-item">
            <div class="milestone-dot ${dotClass(m.status)}"></div>
            <div class="milestone-title">${m.title}</div>
            <div class="milestone-date">${m.date}</div>
            <span class="badge ${m.status==='completed'?'badge-completed':m.status==='progress'?'badge-progress':'badge-planned'}">${m.status}</span>
          </div>`).join('')}
      </div>
    </div>
  </div>`;
}

// ── DOCUMENTS ──
export function renderDocuments() {
  const statusBadge = s => s==='Approved'?'badge-completed':s==='Draft'?'badge-sector':'badge-progress';
  return `
  <div class="section-hero">
    <div class="section-hero-label">Members</div>
    <div style="display:flex;align-items:baseline;gap:10px">
      <div class="section-hero-title">Document Library</div>
      <div class="section-hero-count">${store.documents.length}</div>
    </div>
  </div>
  <div style="background:white;padding:14px 20px;border-bottom:1px solid var(--border);display:flex;gap:10px;align-items:center">
    <div style="position:relative;flex:1;max-width:360px">
      <svg style="position:absolute;left:9px;top:50%;transform:translateY(-50%);color:var(--text-muted)" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
      <input style="width:100%;padding:7px 10px 7px 30px;border:1px solid var(--border);border-radius:8px;font-size:13px;background:var(--bg);outline:none" placeholder="Search documents…">
    </div>
    <button class="btn-create" onclick="openAddDocument()">+ Upload</button>
  </div>
  <div style="background:white;overflow-x:auto">
    <table class="data-table">
      <thead><tr>
        <th><input type="checkbox"></th>
        <th>Name <span class="sort-icon">↕</span></th>
        <th>Type <span class="sort-icon">↕</span></th>
        <th>Status <span class="sort-icon">↕</span></th>
        <th>Project <span class="sort-icon">↕</span></th>
        <th>Size</th>
        <th>Modified <span class="sort-icon">↕</span></th>
        <th></th>
      </tr></thead>
      <tbody>
        ${store.documents.map(d=>`
          <tr>
            <td><input type="checkbox"></td>
            <td><div style="display:flex;align-items:center;gap:8px"><span style="font-size:18px">📄</span><span style="font-weight:500">${d.name}</span></div></td>
            <td>${d.type}</td>
            <td><span class="badge ${statusBadge(d.status)}">${d.status}</span></td>
            <td style="color:var(--text-muted)">${d.project}</td>
            <td style="color:var(--text-muted)">${d.size}</td>
            <td style="color:var(--text-muted)">${d.date}</td>
            <td><div style="display:flex;gap:6px">
              <button class="edit-btn" onclick="openEditDocument(${d.id})">✎</button>
              <button class="btn-danger" onclick="deleteDocument(${d.id})">✕</button>
            </div></td>
          </tr>`).join('')}
      </tbody>
    </table>
  </div>`;
}

// ── FORUM ──
export function renderForum() {
  const sel = store.selectedItem;
  return `
  <div class="section-hero">
    <div class="section-hero-label">Members</div>
    <div class="section-hero-title">Discussion Forums</div>
    <div class="section-hero-sub">Member-only knowledge sharing and coordination</div>
  </div>
  <div class="panels">
    <div class="list-panel">
      <div class="list-toolbar">
        <div class="list-search-wrap">
          <svg class="list-search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
          <input class="list-search" placeholder="Search discussions…">
        </div>
        <button class="btn-create" onclick="openNewPost()">+ Post</button>
      </div>
      <div class="list-items">
        ${store.forumPosts.map(p=>`
          <div class="list-item ${sel&&sel.id===p.id&&sel.type==='forum'?'selected':''}" onclick="selectItem('forum',${p.id})">
            <div style="font-size:11px;color:var(--primary-light);text-transform:uppercase;letter-spacing:.5px;margin-bottom:4px">${p.category}</div>
            <div class="list-item-title">${p.title}</div>
            <div class="list-item-meta">
              <div class="avatar-stack">
                <div class="avatar" style="background:${p.color}">${p.initials}</div>
              </div>
              <span style="font-size:12px;color:var(--text-muted)">${p.replies} replies</span>
              <span class="list-item-date">${p.date}</span>
            </div>
          </div>`).join('')}
      </div>
    </div>
    <div class="detail-panel">
      ${sel&&sel.type==='forum' ? renderForumDetail(store.forumPosts.find(p=>p.id===sel.id)) : '<div class="detail-empty">Select a discussion to read</div>'}
    </div>
  </div>`;
}

export function renderForumDetail(p) {
  if (!p) return '';
  return `
  <div class="detail-card">
    <div class="detail-header">
      <div style="font-size:11px;color:var(--primary-light);text-transform:uppercase;letter-spacing:.5px;margin-bottom:6px">${p.category}</div>
      <div class="detail-title">${p.title}</div>
    </div>
    <div class="detail-section">
      <div class="forum-post-header">
        <div class="forum-avatar" style="background:${p.color}">${p.initials}</div>
        <div><div class="forum-author">${p.author}</div><div class="forum-meta">${p.date}</div></div>
      </div>
      <div class="forum-body">${p.body}</div>
      <div class="forum-stats">
        <div class="forum-stat">💬 ${p.replies} replies</div>
        <div class="forum-stat">👁 24 views</div>
      </div>
    </div>
    <div class="detail-section" style="border-top:1px solid var(--border)">
      <div class="detail-section-title" style="margin-bottom:14px">Reply</div>
      <textarea class="form-textarea" placeholder="Write a reply…"></textarea>
      <div class="form-actions"><button class="btn-primary-sm">Post Reply</button></div>
    </div>
  </div>`;
}

// ── CALENDAR ──
export function renderCalendar() {
  const days = [];
  for (let i=1;i<=30;i++) days.push(i);
  const eventDays = {12:'Wind Atlas Workshop',22:'WTF Q2 Meeting',29:'Policy Working Group'};
  return `
  <div class="section-hero">
    <div class="section-hero-label">Members</div>
    <div class="section-hero-title">Events Calendar — April 2026</div>
  </div>
  <div style="padding:20px">
    <div style="background:white;border-radius:14px;border:1px solid var(--border);padding:20px;margin-bottom:20px">
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:20px">
        <div style="font-size:18px;font-weight:600">April 2026</div>
        <div style="display:flex;gap:8px">
          <button class="btn-secondary">‹ Prev</button>
          <button class="btn-secondary">Next ›</button>
          <button class="btn-create" onclick="openAddEvent()">+ Event</button>
        </div>
      </div>
      <div class="calendar-grid">
        ${['Mon','Tue','Wed','Thu','Fri','Sat','Sun'].map(d=>`<div class="cal-header">${d}</div>`).join('')}
        ${[1,2,3,4,5].map(d=>`<div class="cal-day cal-empty"></div>`).join('')}
        ${days.map(d=>`
          <div class="cal-day ${d===12?'today':''} ${eventDays[d]?'has-event':''}">
            <div class="cal-day-num">${d}</div>
            ${eventDays[d]?`<div class="cal-event-dot">${eventDays[d]}</div>`:''}
          </div>`).join('')}
      </div>
    </div>
    <div style="background:white;border-radius:14px;border:1px solid var(--border);padding:20px">
      <div style="font-size:15px;font-weight:600;margin-bottom:16px">Upcoming Events</div>
      ${store.events.map(e=>`
        <div style="display:flex;align-items:center;gap:16px;padding:14px 0;border-bottom:1px solid var(--border)">
          <div style="background:var(--primary-pale);border-radius:10px;padding:10px;text-align:center;min-width:54px">
            <div style="font-size:10px;color:var(--primary);text-transform:uppercase;font-weight:600">APR</div>
            <div style="font-size:20px;font-weight:700;color:var(--primary)">${e.date.slice(8)}</div>
          </div>
          <div style="flex:1">
            <div style="font-size:14px;font-weight:500">${e.title}</div>
            <div style="font-size:12px;color:var(--text-muted)">&#128205; ${e.location}</div>
          </div>
          <span class="badge badge-planned">${e.type}</span>
          <button class="btn-danger" onclick="deleteEvent(${e.id})">✕</button>
        </div>`).join('')}
    </div>
  </div>`;
}

// ── CONTACTS ──
export function renderContacts() {
  const groups = [...new Set(store.contacts.map(c=>c.group))];
  return `
  <div class="section-hero">
    <div class="section-hero-label">Members Only</div>
    <div style="display:flex;align-items:baseline;gap:10px">
      <div class="section-hero-title">Contact Directory</div>
      <div class="section-hero-count">${store.contacts.length}</div>
    </div>
  </div>
  <div style="background:white;padding:14px 20px;border-bottom:1px solid var(--border);display:flex;gap:10px;align-items:center">
    <div style="position:relative;flex:1;max-width:360px">
      <svg style="position:absolute;left:9px;top:50%;transform:translateY(-50%);color:var(--text-muted)" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
      <input style="width:100%;padding:7px 10px 7px 30px;border:1px solid var(--border);border-radius:8px;font-size:13px;background:var(--bg);outline:none" placeholder="Search contacts…">
    </div>
    <button class="btn-create" onclick="openAddContact()">+ Add</button>
  </div>
  <div style="background:white">
    ${groups.map(g=>`
      <div class="list-section-header">${g}</div>
      ${store.contacts.filter(c=>c.group===g).map(c=>`
        <div class="contact-card">
          <div class="contact-avatar" style="background:${c.color}">${c.initials}</div>
          <div style="flex:1">
            <div class="contact-name">${c.name}</div>
            <div class="contact-org">${c.org}</div>
            <div class="contact-role">${c.role}</div>
          </div>
          <div style="display:flex;gap:6px">
            <button class="edit-btn" onclick="openEditContact(${c.id})">✎ Edit</button>
            <button class="btn-danger" onclick="deleteContact(${c.id})">✕</button>
          </div>
        </div>`).join('')}
    `).join('')}
  </div>`;
}

// ── ADMIN ──
export function renderAdmin() {
  return `
  <div class="section-hero">
    <div class="section-hero-label">Administration</div>
    <div class="section-hero-title">Admin Panel</div>
  </div>
  <div class="admin-tabs">
    <div class="admin-tab active">Users</div>
    <div class="admin-tab">Content</div>
    <div class="admin-tab">Audit Log</div>
    <div class="admin-tab">Notifications</div>
  </div>
  <div class="admin-content">
    <div style="display:flex;justify-content:flex-end;margin-bottom:16px">
      <button class="btn-create" onclick="openInviteUser()">+ Invite User</button>
    </div>
    <div style="background:white;border-radius:12px;border:1px solid var(--border);overflow:hidden">
      <table class="data-table">
        <thead><tr>
          <th>Name</th>
          <th>Email</th>
          <th>Role</th>
          <th>Group</th>
          <th>Status</th>
          <th>Actions</th>
        </tr></thead>
        <tbody>
          ${store.users.map(u=>`
            <tr>
              <td><div style="display:flex;align-items:center;gap:8px">
                <div style="width:28px;height:28px;border-radius:50%;background:var(--primary);display:flex;align-items:center;justify-content:center;font-size:10px;font-weight:600;color:white">${u.name.split(' ').map(n=>n[0]).join('').slice(0,2)}</div>
                <span style="font-weight:500">${u.name}</span>
              </div></td>
              <td style="color:var(--text-muted)">${u.email}</td>
              <td><span class="badge ${u.role==='Admin'?'badge-sector':u.role==='Editor'?'badge-progress':'badge-public'}">${u.role}</span></td>
              <td style="color:var(--text-muted)">${u.group}</td>
              <td><span class="badge ${u.status==='Active'?'badge-active':'badge-planned'}">${u.status}</span></td>
              <td><div style="display:flex;gap:6px">
                <button class="edit-btn" onclick="openEditUser(${u.id})">✎ Edit</button>
                ${u.id>1?`<button class="btn-danger" onclick="deleteUser(${u.id})">Suspend</button>`:''}
              </div></td>
            </tr>`).join('')}
        </tbody>
      </table>
    </div>
  </div>`;
}

// ── INTERACTIONS ──
export function selectItem(type, id) {
  store.selectedItem = { type, id };
  render();
}

// ── MODALS ──
export function openModal(title, bodyHTML, footerHTML) {
  document.getElementById('modal-title').textContent = title;
  document.getElementById('modal-body').innerHTML = bodyHTML;
  document.getElementById('modal-footer').innerHTML = footerHTML;
  document.getElementById('modal-overlay').classList.add('open');
}
export function closeModal() { document.getElementById('modal-overlay').classList.remove('open'); }

export function openAddNews() {
  openModal('New Article', `
    <div class="form-group-inline"><label class="form-label-inline">Title</label><input class="form-input-inline" id="f-title" placeholder="Article title"></div>
    <div class="form-row">
      <div class="form-group-inline"><label class="form-label-inline">Category</label><select class="form-select" id="f-cat"><option>Announcement</option><option>Sector News</option><option>Member Update</option></select></div>
      <div class="form-group-inline"><label class="form-label-inline">Visibility</label><select class="form-select" id="f-vis"><option>Public</option><option>Members</option></select></div>
    </div>
    <div class="form-group-inline"><label class="form-label-inline">Body</label><textarea class="form-textarea" id="f-body" rows="4" placeholder="Article content…"></textarea></div>`,
    `<button class="btn-secondary" onclick="closeModal()">Cancel</button><button class="btn-primary-sm" onclick="saveNews()">Publish</button>`);
}

export function saveNews() {
  const title = document.getElementById('f-title').value.trim();
  if (!title) return alert('Please enter a title');
  store.news.unshift({ id: Date.now(), title, category: document.getElementById('f-cat').value, date: new Date().toISOString().slice(0,10), visibility: document.getElementById('f-vis').value, body: document.getElementById('f-body').value });
  closeModal(); render();
}

export function openEditNews(id) {
  const n = store.news.find(x=>x.id===id);
  openModal('Edit Article', `
    <div class="form-group-inline"><label class="form-label-inline">Title</label><input class="form-input-inline" id="f-title" value="${n.title}"></div>
    <div class="form-row">
      <div class="form-group-inline"><label class="form-label-inline">Category</label><select class="form-select" id="f-cat"><option ${n.category==='Announcement'?'selected':''}>Announcement</option><option ${n.category==='Sector News'?'selected':''}>Sector News</option><option ${n.category==='Member Update'?'selected':''}>Member Update</option></select></div>
      <div class="form-group-inline"><label class="form-label-inline">Visibility</label><select class="form-select" id="f-vis"><option ${n.visibility==='Public'?'selected':''}>Public</option><option ${n.visibility==='Members'?'selected':''}>Members</option></select></div>
    </div>
    <div class="form-group-inline"><label class="form-label-inline">Body</label><textarea class="form-textarea" id="f-body" rows="4">${n.body}</textarea></div>`,
    `<button class="btn-secondary" onclick="closeModal()">Cancel</button><button class="btn-primary-sm" onclick="updateNews(${id})">Save Changes</button>`);
}

export function updateNews(id) {
  const n = store.news.find(x=>x.id===id);
  n.title = document.getElementById('f-title').value;
  n.category = document.getElementById('f-cat').value;
  n.visibility = document.getElementById('f-vis').value;
  n.body = document.getElementById('f-body').value;
  closeModal(); store.selectedItem = {type:'news',id}; render();
}

export function deleteNews(id) {
  if (!confirm('Delete this article?')) return;
  store.news = store.news.filter(n=>n.id!==id);
  store.selectedItem = null; render();
}

export function openAddProject() {
  openModal('New Project', `
    <div class="form-group-inline"><label class="form-label-inline">Project Name</label><input class="form-input-inline" id="f-name" placeholder="Project name"></div>
    <div class="form-row">
      <div class="form-group-inline"><label class="form-label-inline">Region</label><input class="form-input-inline" id="f-region" placeholder="e.g. Lüderitz, ǁKaras"></div>
      <div class="form-group-inline"><label class="form-label-inline">Status</label><select class="form-select" id="f-status"><option>In Progress</option><option>Planned</option><option>Completed</option></select></div>
    </div>
    <div class="form-group-inline"><label class="form-label-inline">Owner Organisation</label><input class="form-input-inline" id="f-owner" placeholder="Org name"></div>
    <div class="form-group-inline"><label class="form-label-inline">Capacity</label><input class="form-input-inline" id="f-cap" placeholder="e.g. 50 MW"></div>
    <div class="form-group-inline"><label class="form-label-inline">Summary</label><textarea class="form-textarea" id="f-body" rows="3" placeholder="Project description…"></textarea></div>`,
    `<button class="btn-secondary" onclick="closeModal()">Cancel</button><button class="btn-primary-sm" onclick="saveProject()">Add Project</button>`);
}

export function saveProject() {
  const name = document.getElementById('f-name').value.trim();
  if (!name) return alert('Please enter a project name');
  store.projects.push({ id: Date.now(), name, region: document.getElementById('f-region').value, status: document.getElementById('f-status').value, owner: document.getElementById('f-owner').value, capacity: document.getElementById('f-cap').value, summary: document.getElementById('f-body').value, milestones: [] });
  closeModal(); render();
}

export function openEditProject(id) {
  const p = store.projects.find(x=>x.id===id);
  openModal('Edit Project', `
    <div class="form-group-inline"><label class="form-label-inline">Project Name</label><input class="form-input-inline" id="f-name" value="${p.name}"></div>
    <div class="form-row">
      <div class="form-group-inline"><label class="form-label-inline">Region</label><input class="form-input-inline" id="f-region" value="${p.region}"></div>
      <div class="form-group-inline"><label class="form-label-inline">Status</label><select class="form-select" id="f-status"><option ${p.status==='In Progress'?'selected':''}>In Progress</option><option ${p.status==='Planned'?'selected':''}>Planned</option><option ${p.status==='Completed'?'selected':''}>Completed</option></select></div>
    </div>
    <div class="form-group-inline"><label class="form-label-inline">Owner</label><input class="form-input-inline" id="f-owner" value="${p.owner}"></div>
    <div class="form-group-inline"><label class="form-label-inline">Capacity</label><input class="form-input-inline" id="f-cap" value="${p.capacity}"></div>
    <div class="form-group-inline"><label class="form-label-inline">Summary</label><textarea class="form-textarea" id="f-body" rows="3">${p.summary}</textarea></div>`,
    `<button class="btn-secondary" onclick="closeModal()">Cancel</button><button class="btn-primary-sm" onclick="updateProject(${id})">Save Changes</button>`);
}

export function updateProject(id) {
  const p = store.projects.find(x=>x.id===id);
  p.name = document.getElementById('f-name').value;
  p.region = document.getElementById('f-region').value;
  p.status = document.getElementById('f-status').value;
  p.owner = document.getElementById('f-owner').value;
  p.capacity = document.getElementById('f-cap').value;
  p.summary = document.getElementById('f-body').value;
  closeModal(); store.selectedItem = {type:'project',id}; render();
}

export function deleteProject(id) {
  if (!confirm('Delete this project?')) return;
  store.projects = store.projects.filter(p=>p.id!==id);
  store.selectedItem = null; render();
}

export function openAddDocument() {
  openModal('Upload Document', `
    <div class="form-group-inline"><label class="form-label-inline">Document Name</label><input class="form-input-inline" id="f-name" placeholder="e.g. Wind Atlas Report Q1 2026"></div>
    <div class="form-row">
      <div class="form-group-inline"><label class="form-label-inline">Type</label><select class="form-select" id="f-type"><option>Report</option><option>Policy</option><option>Technical</option><option>Minutes</option></select></div>
      <div class="form-group-inline"><label class="form-label-inline">Status</label><select class="form-select" id="f-status"><option>Draft</option><option>In Review</option><option>Approved</option></select></div>
    </div>
    <div class="form-group-inline"><label class="form-label-inline">Project</label><input class="form-input-inline" id="f-proj" placeholder="Related project or working group"></div>
    <div class="form-group-inline"><label class="form-label-inline">File (demo only)</label><input type="file" style="font-size:13px" accept=".pdf,.docx"></div>`,
    `<button class="btn-secondary" onclick="closeModal()">Cancel</button><button class="btn-primary-sm" onclick="saveDocument()">Upload</button>`);
}

export function saveDocument() {
  const name = document.getElementById('f-name').value.trim();
  if (!name) return alert('Please enter a document name');
  store.documents.unshift({ id: Date.now(), name, type: document.getElementById('f-type').value, status: document.getElementById('f-status').value, project: document.getElementById('f-proj').value, date: new Date().toISOString().slice(0,10), size: 'N/A' });
  closeModal(); render();
}

export function openEditDocument(id) {
  const d = store.documents.find(x=>x.id===id);
  openModal('Edit Document', `
    <div class="form-group-inline"><label class="form-label-inline">Name</label><input class="form-input-inline" id="f-name" value="${d.name}"></div>
    <div class="form-row">
      <div class="form-group-inline"><label class="form-label-inline">Type</label><select class="form-select" id="f-type"><option ${d.type==='Report'?'selected':''}>Report</option><option ${d.type==='Policy'?'selected':''}>Policy</option><option ${d.type==='Technical'?'selected':''}>Technical</option><option ${d.type==='Minutes'?'selected':''}>Minutes</option></select></div>
      <div class="form-group-inline"><label class="form-label-inline">Status</label><select class="form-select" id="f-status"><option ${d.status==='Draft'?'selected':''}>Draft</option><option ${d.status==='In Review'?'selected':''}>In Review</option><option ${d.status==='Approved'?'selected':''}>Approved</option></select></div>
    </div>`,
    `<button class="btn-secondary" onclick="closeModal()">Cancel</button><button class="btn-primary-sm" onclick="updateDocument(${id})">Save</button>`);
}

export function updateDocument(id) {
  const d = store.documents.find(x=>x.id===id);
  d.name = document.getElementById('f-name').value;
  d.type = document.getElementById('f-type').value;
  d.status = document.getElementById('f-status').value;
  closeModal(); render();
}

export function deleteDocument(id) {
  if (!confirm('Remove this document?')) return;
  store.documents = store.documents.filter(d=>d.id!==id);
  render();
}

export function openNewPost() {
  openModal('New Discussion Post', `
    <div class="form-group-inline"><label class="form-label-inline">Category</label><select class="form-select" id="f-cat"><option>Policy & Regulation</option><option>Wind Measurement & Data</option><option>Project Updates</option><option>Green Hydrogen</option><option>General</option></select></div>
    <div class="form-group-inline"><label class="form-label-inline">Title</label><input class="form-input-inline" id="f-title" placeholder="Discussion title"></div>
    <div class="form-group-inline"><label class="form-label-inline">Post</label><textarea class="form-textarea" id="f-body" rows="4" placeholder="Write your post…"></textarea></div>`,
    `<button class="btn-secondary" onclick="closeModal()">Cancel</button><button class="btn-primary-sm" onclick="savePost()">Post</button>`);
}

export function savePost() {
  const title = document.getElementById('f-title').value.trim();
  if (!title) return alert('Please enter a title');
  store.forumPosts.unshift({ id: Date.now(), category: document.getElementById('f-cat').value, title, author: 'Admin User', initials: 'AD', color: '#004F9F', date: 'Today', replies: 0, body: document.getElementById('f-body').value });
  closeModal(); render();
}

export function openAddEvent() {
  openModal('New Event', `
    <div class="form-group-inline"><label class="form-label-inline">Title</label><input class="form-input-inline" id="f-title" placeholder="Event name"></div>
    <div class="form-row">
      <div class="form-group-inline"><label class="form-label-inline">Date</label><input type="date" class="form-input-inline" id="f-date" value="2026-04-22"></div>
      <div class="form-group-inline"><label class="form-label-inline">Type</label><select class="form-select" id="f-type"><option>Meeting</option><option>Workshop</option><option>Conference</option><option>Webinar</option></select></div>
    </div>
    <div class="form-group-inline"><label class="form-label-inline">Location</label><input class="form-input-inline" id="f-loc" placeholder="Venue or Online"></div>`,
    `<button class="btn-secondary" onclick="closeModal()">Cancel</button><button class="btn-primary-sm" onclick="saveEvent()">Add Event</button>`);
}

export function saveEvent() {
  const title = document.getElementById('f-title').value.trim();
  if (!title) return alert('Please enter a title');
  store.events.push({ id: Date.now(), title, date: document.getElementById('f-date').value, type: document.getElementById('f-type').value, location: document.getElementById('f-loc').value });
  closeModal(); render();
}

export function deleteEvent(id) {
  if (!confirm('Delete this event?')) return;
  store.events = store.events.filter(e=>e.id!==id);
  render();
}

export function openAddContact() {
  openModal('Add Contact', `
    <div class="form-group-inline"><label class="form-label-inline">Organisation Name</label><input class="form-input-inline" id="f-name" placeholder="e.g. Namibia Energy Institute"></div>
    <div class="form-row">
      <div class="form-group-inline"><label class="form-label-inline">Initials</label><input class="form-input-inline" id="f-initials" placeholder="NE" maxlength="2"></div>
      <div class="form-group-inline"><label class="form-label-inline">Stakeholder Group</label><select class="form-select" id="f-group"><option>Government</option><option>State Entities</option><option>Development Partners</option><option>Technical Institutions</option><option>Private Sector</option></select></div>
    </div>
    <div class="form-group-inline"><label class="form-label-inline">Role</label><input class="form-input-inline" id="f-role" placeholder="Role in WTF"></div>`,
    `<button class="btn-secondary" onclick="closeModal()">Cancel</button><button class="btn-primary-sm" onclick="saveContact()">Add Contact</button>`);
}

export function saveContact() {
  const name = document.getElementById('f-name').value.trim();
  if (!name) return alert('Enter organisation name');
  const colors = ['#004F9F','#0077C8','#2E7D32','#7C3AED','#B91C1C','#0369A1'];
  store.contacts.push({ id: Date.now(), name, org: name, role: document.getElementById('f-role').value, group: document.getElementById('f-group').value, initials: document.getElementById('f-initials').value||'??', color: colors[Math.floor(Math.random()*colors.length)] });
  closeModal(); render();
}

export function openEditContact(id) {
  const c = store.contacts.find(x=>x.id===id);
  openModal('Edit Contact', `
    <div class="form-group-inline"><label class="form-label-inline">Name</label><input class="form-input-inline" id="f-name" value="${c.name}"></div>
    <div class="form-group-inline"><label class="form-label-inline">Organisation</label><input class="form-input-inline" id="f-org" value="${c.org}"></div>
    <div class="form-group-inline"><label class="form-label-inline">Role</label><input class="form-input-inline" id="f-role" value="${c.role}"></div>`,
    `<button class="btn-secondary" onclick="closeModal()">Cancel</button><button class="btn-primary-sm" onclick="updateContact(${id})">Save</button>`);
}

export function updateContact(id) {
  const c = store.contacts.find(x=>x.id===id);
  c.name = document.getElementById('f-name').value;
  c.org = document.getElementById('f-org').value;
  c.role = document.getElementById('f-role').value;
  closeModal(); render();
}

export function deleteContact(id) {
  if (!confirm('Remove this contact?')) return;
  store.contacts = store.contacts.filter(c=>c.id!==id);
  render();
}

export function openInviteUser() {
  openModal('Invite New Member', `
    <div class="form-group-inline"><label class="form-label-inline">Full Name</label><input class="form-input-inline" id="f-name" placeholder="Full name"></div>
    <div class="form-group-inline"><label class="form-label-inline">Email Address</label><input class="form-input-inline" type="email" id="f-email" placeholder="user@organisation.com"></div>
    <div class="form-row">
      <div class="form-group-inline"><label class="form-label-inline">Role</label><select class="form-select" id="f-role"><option>Member</option><option>Contributor</option><option>Editor</option><option>Admin</option></select></div>
      <div class="form-group-inline"><label class="form-label-inline">Stakeholder Group</label><select class="form-select" id="f-group"><option>Government</option><option>State Entities</option><option>Development Partners</option><option>Technical Institutions</option><option>Private Sector</option></select></div>
    </div>
    <div style="background:var(--primary-pale);border-radius:8px;padding:12px;font-size:12px;color:var(--primary)">An invitation email will be sent with a 48-hour sign-up link. No public self-registration is available.</div>`,
    `<button class="btn-secondary" onclick="closeModal()">Cancel</button><button class="btn-primary-sm" onclick="saveUser()">Send Invitation</button>`);
}

export function saveUser() {
  const name = document.getElementById('f-name').value.trim();
  if (!name) return alert('Enter a name');
  store.users.push({ id: Date.now(), name, email: document.getElementById('f-email').value, role: document.getElementById('f-role').value, group: document.getElementById('f-group').value, status: 'Invited' });
  closeModal(); render();
}

export function openEditUser(id) {
  const u = store.users.find(x=>x.id===id);
  openModal('Edit User', `
    <div class="form-group-inline"><label class="form-label-inline">Name</label><input class="form-input-inline" id="f-name" value="${u.name}"></div>
    <div class="form-group-inline"><label class="form-label-inline">Email</label><input class="form-input-inline" id="f-email" value="${u.email}"></div>
    <div class="form-row">
      <div class="form-group-inline"><label class="form-label-inline">Role</label><select class="form-select" id="f-role"><option ${u.role==='Member'?'selected':''}>Member</option><option ${u.role==='Contributor'?'selected':''}>Contributor</option><option ${u.role==='Editor'?'selected':''}>Editor</option><option ${u.role==='Admin'?'selected':''}>Admin</option></select></div>
      <div class="form-group-inline"><label class="form-label-inline">Group</label><select class="form-select" id="f-group"><option ${u.group==='Government'?'selected':''}>Government</option><option ${u.group==='State Entities'?'selected':''}>State Entities</option><option ${u.group==='Development Partners'?'selected':''}>Development Partners</option><option ${u.group==='Technical Institutions'?'selected':''}>Technical Institutions</option><option ${u.group==='Private Sector'?'selected':''}>Private Sector</option></select></div>
    </div>`,
    `<button class="btn-secondary" onclick="closeModal()">Cancel</button><button class="btn-primary-sm" onclick="updateUser(${id})">Save Changes</button>`);
}

export function updateUser(id) {
  const u = store.users.find(x=>x.id===id);
  u.name = document.getElementById('f-name').value;
  u.email = document.getElementById('f-email').value;
  u.role = document.getElementById('f-role').value;
  u.group = document.getElementById('f-group').value;
  closeModal(); render();
}

export function deleteUser(id) {
  if (!confirm('Suspend this user?')) return;
  store.users.find(u=>u.id===id).status = 'Suspended';
  render();
}

// ── AUTH ──
export function doLogin() {
  const email = document.getElementById('login-email').value;
  if (!email) return;
  document.getElementById('login-screen').style.display = 'none';
  document.getElementById('app').style.display = 'block';
  render();
}

export function doLogout() {
  document.getElementById('app').style.display = 'none';
  document.getElementById('login-screen').style.display = 'flex';
}

export function toggleMobileSidebar() {
  document.getElementById('sidebar').classList.toggle('mobile-open');
}

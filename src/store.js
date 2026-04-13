export const store = {
  currentSection: 'dashboard',
  selectedItem: null,
  user: { name: 'Admin User', email: 'admin@wtf-namibia.org', role: 'Admin' },

  news: [
    { id: 1, title: 'WTF Information Platform Launched', category: 'Announcement', date: '2026-04-01', visibility: 'Public', body: 'The Wind Task Force of Namibia is pleased to announce the launch of its new Information Sharing Platform. The platform provides a central knowledge hub for WTF members to access wind energy resources, project updates, policy documents, and measurement data. Members will receive email notifications when new content is published.' },
    { id: 2, title: 'NGH2P Secures N$50 Million for Wind Measurement Campaign', category: 'Sector News', date: '2026-03-15', visibility: 'Public', body: 'The Namibia Green Hydrogen Programme (NGH2P) has secured over N$50 million in grant funding from the German Federal Ministry of Economic Affairs and Environment to launch a comprehensive wind resource measurement campaign at the Tsau //Khaeb National Park.' },
    { id: 3, title: 'Hyphen Hydrogen Energy\'s Met Masts Inaugurated at Tsau //Khaeb', category: 'Sector News', date: '2026-02-20', visibility: 'Public', body: 'In April 2024, President Nangolo Mbumba inaugurated eleven 120-metre meteorological masts at Tsau //Khaeb National Park for Hyphen Hydrogen Energy\'s 3 GW green hydrogen project. The installations will capture comprehensive wind and solar resource data.' },
    { id: 4, title: 'WTF Quarterly Meeting Minutes — Q1 2026', category: 'Member Update', date: '2026-01-30', visibility: 'Members', body: 'Minutes from the Q1 2026 WTF quarterly coordination meeting held in Windhoek. Key agenda items: Wind Atlas progress update, new measurement campaigns, policy working group report.' },
  ],

  projects: [
    { id: 1, name: 'Diaz Wind Farm — InnoVent', region: 'Lüderitz, ǁKaras Region', status: 'Completed', owner: 'InnoVent / InnoSun Energy', capacity: '44 MW', summary: 'Building on its operational Ombepo wind farm (3 turbines, 6 MW), InnoVent constructed the Diaz wind farm (11 turbines, 44 MW) near Lüderitz. Commissioned July 2025. Wind measurements indicate ~5,000 hours of full production per year.', milestones: [{title:'Construction start', date:'Jan 2023', status:'completed'},{title:'Commissioning', date:'Jul 2025', status:'completed'}] },
    { id: 2, name: 'Hyphen Green Hydrogen Project', region: 'Tsau //Khaeb National Park', status: 'In Progress', owner: 'Hyphen Hydrogen Energy', capacity: '4.0 GW wind + 3.5 GW solar', summary: 'Landmark 3 GW green hydrogen project. Plans 4.0 GW wind capacity (~600 turbines, 60% capacity factor) plus 3.5 GW solar PV. Eleven 120m met masts inaugurated April 2024. Early works 13% complete as of Aug 2025.', milestones: [{title:'Met mast installation', date:'Apr 2024', status:'completed'},{title:'Early works phase', date:'Aug 2025', status:'progress'},{title:'Final Investment Decision', date:'Dec 2026', status:'planned'}] },
    { id: 3, name: 'Namdeb Wind Energy Facility', region: 'Oranjemund, ǁKaras Region', status: 'In Progress', owner: 'Namdeb / Envusa Energy', capacity: '34 MW', summary: '34 MW wind facility ~45 km north of Oranjemund to replace up to 50% of Namdeb\'s high-carbon electricity. Measurement masts installed from 2020. Developed by Envusa Energy (Anglo American / EDF Renewables JV).', milestones: [{title:'Wind mast installation', date:'2020', status:'completed'},{title:'Target operational date', date:'Dec 2025', status:'progress'}] },
    { id: 4, name: 'Daures Green Hydrogen Village', region: 'Erongo Region', status: 'In Progress', owner: 'Daures GHV', capacity: '5.5 GW hybrid', summary: 'Targets 180,000 tonnes of green hydrogen and 1 million tonnes of green ammonia annually. Pilot phase launched Q1 2025. Plans 5.5 GW hybrid renewable facility.', milestones: [{title:'Pilot phase launch', date:'Mar 2025', status:'completed'},{title:'Full facility development', date:'2030', status:'planned'}] },
    { id: 5, name: 'NGH2P Wind Measurement Campaign', region: 'Tsau //Khaeb National Park', status: 'In Progress', owner: 'Namibia Green Hydrogen Programme', capacity: 'N$50M campaign', summary: 'Comprehensive wind resource measurement campaign funded by N$50 million grant from the German Federal Ministry. Launched Q1 2025. Campaign 13% complete as of August 2025.', milestones: [{title:'Grant secured', date:'Jan 2025', status:'completed'},{title:'Campaign launched', date:'Mar 2025', status:'completed'},{title:'Campaign completion', date:'Dec 2026', status:'planned'}] },
  ],

  documents: [
    { id: 1, name: 'Wind Energy Policy Framework — Namibia 2025', type: 'Policy', status: 'Approved', project: 'Policy Working Group', date: '2026-03-01', size: '2.4 MB' },
    { id: 2, name: 'NWRAP Data Report Q4 2025', type: 'Report', status: 'Approved', project: 'NWRAP', date: '2026-01-15', size: '8.1 MB' },
    { id: 3, name: 'WTF Meeting Minutes Q1 2026', type: 'Minutes', status: 'In Review', project: 'WTF Secretariat', date: '2026-02-10', size: '0.8 MB' },
    { id: 4, name: 'Wind Atlas Methodology Draft', type: 'Report', status: 'Draft', project: 'Wind Atlas', date: '2026-02-28', size: '5.3 MB' },
    { id: 5, name: 'Hyphen Met Mast Technical Specifications', type: 'Technical', status: 'Approved', project: 'Hyphen GH2', date: '2025-12-01', size: '3.7 MB' },
    { id: 6, name: 'GET.transform Programme Overview', type: 'Report', status: 'Approved', project: 'GIZ / GET.transform', date: '2025-11-20', size: '1.2 MB' },
  ],

  contacts: [
    { id: 1, name: 'Directorate of Energy', org: 'Ministry of Industries, Mines and Energy', role: 'WTF Lead Agency', group: 'Government', initials: 'ME', color: '#004F9F' },
    { id: 2, name: 'GIZ Namibia', org: 'GET.transform Programme', role: 'Development Partner', group: 'Development Partners', initials: 'GZ', color: '#0077C8' },
    { id: 3, name: 'NamPower', org: 'National Power Utility', role: 'State Entity — Transmission & System Op', group: 'State Entities', initials: 'NP', color: '#2E7D32' },
    { id: 4, name: 'NUST', org: 'Namibia University of Science and Technology', role: 'NWRAP Project Management', group: 'Technical Institutions', initials: 'NU', color: '#7C3AED' },
    { id: 5, name: 'Danish Energy Agency', org: 'Danish Energy Agency', role: 'Development Partner', group: 'Development Partners', initials: 'DE', color: '#B91C1C' },
    { id: 6, name: 'InnoVent / InnoSun Energy', org: 'InnoVent Namibia', role: 'Private Sector — Wind Developer', group: 'Private Sector', initials: 'IV', color: '#0369A1' },
    { id: 7, name: 'Gobabeb Research Centre', org: 'Gobabeb-Namib Research Institute', role: 'Equipment Hosting — NWRAP', group: 'Technical Institutions', initials: 'GB', color: '#B45309' },
    { id: 8, name: 'Mzuzu Energy Ltd', org: 'Mzuzu Energy Ltd', role: 'WTF Secretariat / Platform Manager', group: 'Development Partners', initials: 'MZ', color: '#065F46' },
  ],

  forumPosts: [
    { id: 1, category: 'Wind Measurement & Data', title: 'LiDAR vs Cup Anemometer — experience from NWRAP?', author: 'NUST Rep', initials: 'NU', color: '#7C3AED', date: 'Apr 10, 2026', replies: 4, body: 'We are reviewing our measurement methodology for the coastal zone and would appreciate any experience members have with LiDAR vs traditional cup anemometers in high-salinity coastal environments.' },
    { id: 2, category: 'Policy & Regulation', title: 'Update on Renewable Energy Feed-in Tariff revision', author: 'ECB Representative', initials: 'EC', color: '#004F9F', date: 'Apr 8, 2026', replies: 7, body: 'The Electricity Control Board would like to inform WTF members that the revision process for the REFIT framework is currently under public consultation. Comments close 30 April 2026.' },
    { id: 3, category: 'Green Hydrogen', title: 'Coordination on Tsau //Khaeb measurement campaigns', author: 'GIZ Namibia', initials: 'GZ', color: '#0077C8', date: 'Apr 5, 2026', replies: 3, body: 'Multiple measurement campaigns are now operating in the same geographic area (Hyphen, NGH2P, World Bank). Should we establish a coordination protocol to avoid duplication and share baseline data?' },
    { id: 4, category: 'Project Updates', title: 'Diaz Wind Farm — commissioning lessons learned', author: 'InnoVent', initials: 'IV', color: '#0369A1', date: 'Mar 28, 2026', replies: 2, body: 'The Diaz Wind Farm at Lüderitz was successfully commissioned in July 2025. We are happy to share key lessons learned from the measurement-to-commissioning journey with WTF members.' },
  ],

  events: [
    { id: 1, title: 'WTF Quarterly Meeting — Q2 2026', date: '2026-04-22', type: 'Meeting', location: 'Windhoek, MIME Offices' },
    { id: 2, title: 'Wind Atlas Technical Workshop', date: '2026-04-15', type: 'Workshop', location: 'NUST, Windhoek' },
    { id: 3, title: 'Namibia Green Energy Forum', date: '2026-05-08', type: 'Conference', location: 'Safari Court Hotel, Windhoek' },
    { id: 4, title: 'WTF Policy Working Group', date: '2026-04-29', type: 'Meeting', location: 'Online / Teams' },
  ],

  users: [
    { id: 1, name: 'Admin User', email: 'admin@wtf-namibia.org', role: 'Admin', group: 'Secretariat', status: 'Active' },
    { id: 2, name: 'GIZ Programme Officer', email: 'giz@namibia.org', role: 'Editor', group: 'Development Partners', status: 'Active' },
    { id: 3, name: 'NUST Researcher', email: 'nust@nust.na', role: 'Member', group: 'Technical Institutions', status: 'Active' },
    { id: 4, name: 'ECB Representative', email: 'ecb@ecb.org.na', role: 'Member', group: 'Government', status: 'Active' },
    { id: 5, name: 'NamPower Engineer', email: 'nam@nampower.na', role: 'Contributor', group: 'State Entities', status: 'Invited' },
  ]
};

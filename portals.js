/* ═══════════════════════════════════════════════════
   GOLDEN AL-MOUTAMED  ·  PORTALS.JS  ·  v3.0
═══════════════════════════════════════════════════ */

/* ── CREDENTIALS ── */
const CREDS = {
  employee: [
    { u: 'admin',     p: 'admin123',  name: 'Ahmed Al-Mulla',    role: 'Project Manager',     roleAr: 'مدير المشاريع' },
    { u: 'engineer1', p: 'eng123',    name: 'Mohammed Hassan',   role: 'Fire Engineer',        roleAr: 'مهندس حريق'    },
  ],
  client: [
    { u: 'client1',   p: 'pass1',     name: 'Al-Ahmadi Co-op Society',       id: 'C001' },
    { u: 'client2',   p: 'pass2',     name: 'Touristic Enterprises Co.',     id: 'C002' },
    { u: 'client3',   p: 'pass3',     name: 'Kuwait National Guard — Camp A', id: 'C003' },
  ]
};

/* ── PROJECTS ── */
const PROJECTS = [
  {
    id:'P001', name:'Al-Ahmadi Co-op FF System', nameAr:'نظام مكافحة حريق جمعية الأحمدي',
    client:'C001', type:'Firefighting', typeAr:'مكافحة الحريق',
    status:'active', pct:72,
    start:'2024-10-01', deadline:'2025-06-30',
    eng:'Mohammed Hassan',
    contract:18500, collected:9250, due:4625, remaining:4625,
    phases:['Design','KFF Approval','Fabrication','Installation','Testing'],
    phasesAr:['التصميم','موافقة KFF','التصنيع','التركيب','الاختبار'],
    phaseDone:3, phaseActive:3,
    notes:[
      { date:'2025-03-10', text:'Sprinkler installation on floors 1-3 completed. Floor 4 in progress.' },
      { date:'2025-02-20', text:'KFF approval received for all zones. Engineering team commended.' },
    ]
  },
  {
    id:'P002', name:'KPTC Admin Building FA', nameAr:'نظام إنذار حريق مبنى KPTC',
    client:'C002', type:'Fire Alarm', typeAr:'إنذار الحريق',
    status:'active', pct:45,
    start:'2025-01-15', deadline:'2025-07-30',
    eng:'Ahmed Al-Mulla',
    contract:12000, collected:6000, due:3000, remaining:3000,
    phases:['Design','KFF Approval','Procurement','Installation','Commissioning'],
    phasesAr:['التصميم','موافقة KFF','المشتريات','التركيب','التشغيل'],
    phaseDone:2, phaseActive:2,
    notes:[
      { date:'2025-03-15', text:'Cable pulling started on floors 2-5. Expected completion by end of month.' },
    ]
  },
  {
    id:'P003', name:'KNG Camp Smoke Ventilation', nameAr:'تهوية دخان معسكر الحرس الوطني',
    client:'C003', type:'Smoke Ventilation', typeAr:'تهوية الدخان',
    status:'pending', pct:15,
    start:'2025-02-01', deadline:'2025-09-15',
    eng:'Mohammed Hassan',
    contract:25000, collected:7500, due:0, remaining:17500,
    phases:['Design','KFF Approval','Procurement','Installation','Testing'],
    phasesAr:['التصميم','موافقة KFF','المشتريات','التركيب','الاختبار'],
    phaseDone:0, phaseActive:0,
    notes:[
      { date:'2025-03-01', text:'Initial site survey completed. Awaiting KFF design review meeting.' },
    ]
  },
  {
    id:'P004', name:'Agility Warehouse Safety Systems', nameAr:'أنظمة سلامة مستودعات أجيليتي',
    client:'C001', type:'FF + FA System', typeAr:'إطفاء + إنذار',
    status:'done', pct:100,
    start:'2024-05-01', deadline:'2024-12-31',
    eng:'Ahmed Al-Mulla',
    contract:42000, collected:42000, due:0, remaining:0,
    phases:['Design','KFF Approval','Fabrication','Installation','Testing'],
    phasesAr:['التصميم','موافقة KFF','التصنيع','التركيب','الاختبار'],
    phaseDone:5, phaseActive:-1,
    notes:[
      { date:'2025-01-10', text:'Final handover completed. All systems commissioned and tested. Certificate issued.' },
    ]
  },
  {
    id:'P005', name:'Gulf Cable HQ Fire Alarm', nameAr:'نظام إنذار حريق خليج للكابلات',
    client:'C002', type:'Fire Alarm', typeAr:'إنذار الحريق',
    status:'hold', pct:30,
    start:'2024-11-01', deadline:'2025-05-30',
    eng:'Mohammed Hassan',
    contract:9500, collected:4750, due:2375, remaining:2375,
    phases:['Design','KFF Approval','Procurement','Installation','Commissioning'],
    phasesAr:['التصميم','موافقة KFF','المشتريات','التركيب','التشغيل'],
    phaseDone:1, phaseActive:1,
    notes:[
      { date:'2025-02-28', text:'Project on hold — awaiting client approval for design scope change.' },
    ]
  },
];

/* ── SCHEDULE ── */
const SCHEDULE = [
  { id:'S001', proj:'Al-Ahmadi Co-op FF System',       type:'Monthly Inspection',  date:'2025-04-10', eng:'Mohammed Hassan', status:'upcoming', notes:'Check all sprinkler heads and valve positions.' },
  { id:'S002', proj:'KPTC Admin Building FA',           type:'Quarterly FA Test',   date:'2025-04-15', eng:'Ahmed Al-Mulla',  status:'upcoming', notes:'Full alarm test + evacuation drill coordination.' },
  { id:'S003', proj:'KFF Design Approval — KPTC',       type:'KFF Site Visit',       date:'2025-04-20', eng:'Ahmed Al-Mulla',  status:'upcoming', notes:'Prepare all drawings and data sheets for inspector.' },
  { id:'S004', proj:'Agility Warehouse Systems',        type:'Annual Service',        date:'2025-05-01', eng:'Mohammed Hassan', status:'scheduled', notes:'Full system inspection and preventive maintenance.' },
  { id:'S005', proj:'Gulf Cable HQ',                    type:'Resume Site Visit',    date:'2025-05-10', eng:'Mohammed Hassan', status:'scheduled', notes:'Meeting with PM to agree scope change and restart.' },
  { id:'S006', proj:'KNG Camp Smoke Ventilation',       type:'Site Survey (2nd)',    date:'2025-03-25', eng:'Ahmed Al-Mulla',  status:'overdue',   notes:'Detailed measurement survey for shop drawings.' },
];

/* ── QUOTES ── */
const QUOTES = [
  { id:'Q2025-001', client:'MG Motors Kuwait',          service:'FF + FA System',        amount:28000, date:'2025-03-01', valid:'2025-04-01', status:'pending'  },
  { id:'Q2025-002', client:'Touristic Enterprises Co.', service:'Smoke Ventilation Sys.',amount:14500, date:'2025-03-10', valid:'2025-04-10', status:'approved' },
  { id:'Q2025-003', client:'Al Fulaij Commercial',      service:'CCTV System',           amount:6200,  date:'2025-03-15', valid:'2025-04-15', status:'pending'  },
  { id:'Q2025-004', client:'Ministry of Education',     service:'Annual Maintenance',    amount:38000, date:'2025-02-20', valid:'2025-03-20', status:'approved' },
  { id:'Q2025-005', client:'Gulf Cable Company',        service:'FA System Expansion',   amount:11000, date:'2025-01-10', valid:'2025-02-10', status:'rejected' },
  { id:'Q2025-006', client:'New Client — TBD',          service:'Full Safety Audit',     amount:4500,  date:'2025-03-20', valid:'2025-04-20', status:'draft'    },
];

/* ── STATE ── */
let currentUser = null, currentPortal = null, empTab = 'dashboard';

/* ══════════════════════════
   LOGIN
══════════════════════════ */
function doLogin() {
  const u = document.getElementById('lusr').value.trim();
  const p = document.getElementById('lpwd').value;
  const found = CREDS[loginType].find(c => c.u === u && c.p === p);
  if (!found) { document.getElementById('loginErr').style.display = 'block'; return; }

  currentUser = found; currentPortal = loginType;
  closeLogin();

  if (loginType === 'employee') {
    document.querySelector('.ep-uname').textContent = found.name;
    document.querySelector('.ep-role').textContent = LANG === 'ar' ? found.roleAr : found.role;
    document.querySelector('.ep-avatar').textContent = found.name.split(' ').map(w => w[0]).join('').slice(0, 2);
    showPage('pageEmployee');
    switchEmpTab('dashboard');
  } else {
    const n = LANG === 'ar' ? found.name : found.name;
    document.getElementById('cpWelcome').innerHTML = (LANG === 'ar' ? 'أهلاً، ' : 'Welcome, ') + `<span>${n}</span>`;
    showPage('pageClient');
    renderClient(found.id);
  }
}

function logout() { currentUser = null; currentPortal = null; goHome(); }

/* Enter key login */
document.addEventListener('keydown', e => {
  if (e.key === 'Enter' && document.getElementById('loginOverlay').classList.contains('open')) doLogin();
});

/* ══════════════════════════
   EMPLOYEE PORTAL
══════════════════════════ */
function switchEmpTab(tab) {
  empTab = tab;
  document.querySelectorAll('.ep-ni').forEach((el, i) => {
    const tabs = ['dashboard', 'projects', 'schedule', 'quotes', 'maintenance', '__', 'reports'];
    el.classList.toggle('on', tabs[i] === tab);
  });
  const main = document.getElementById('epMain');
  main.innerHTML = buildEmpTab(tab);
}

function fmt(n) { return (n || 0).toLocaleString(); }

function buildEmpTab(tab) {
  const d = new Date();
  const ds = d.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
  const hr = d.getHours();
  const greet = hr < 12 ? 'Good Morning' : hr < 17 ? 'Good Afternoon' : 'Good Evening';

  if (tab === 'dashboard') {
    const active = PROJECTS.filter(p => p.status === 'active').length;
    const tot = PROJECTS.reduce((s, p) => s + p.contract, 0);
    const col = PROJECTS.reduce((s, p) => s + p.collected, 0);
    const ov = SCHEDULE.filter(s => s.status === 'overdue').length;

    return `
    <div class="ep-topbar">
      <div class="ep-greeting">${greet}, ${currentUser ? currentUser.name.split(' ')[0] : 'Ahmed'} 👋</div>
      <div class="ep-datechip">📅 ${ds}</div>
    </div>
    <div class="kpi-grid">
      <div class="kpi-c" style="--kc1:var(--cr);--kc2:var(--cr3)">
        <div class="kpi-trend up">↑ ${active} Active</div>
        <div class="kpi-ico">🏗️</div>
        <div class="kpi-v">${active}<small> / ${PROJECTS.length}</small></div>
        <div class="kpi-l">Active Projects</div>
      </div>
      <div class="kpi-c" style="--kc1:var(--gld);--kc2:var(--gld2)">
        <div class="kpi-trend up">↑ KWD</div>
        <div class="kpi-ico">💰</div>
        <div class="kpi-v">${(tot / 1000).toFixed(0)}<small>K</small></div>
        <div class="kpi-l">Total Contract Value</div>
      </div>
      <div class="kpi-c" style="--kc1:#27ae60;--kc2:#2ecc71">
        <div class="kpi-trend up">↑ On Track</div>
        <div class="kpi-ico">✅</div>
        <div class="kpi-v">${Math.round(col / tot * 100)}<small>%</small></div>
        <div class="kpi-l">Collection Rate</div>
      </div>
      <div class="kpi-c" style="--kc1:${ov > 0 ? 'var(--cr)' : '#27ae60'};--kc2:${ov > 0 ? 'var(--cr3)' : '#2ecc71'}">
        <div class="kpi-trend ${ov > 0 ? 'dn' : 'up'}">${ov > 0 ? '⚠️' : '✓'} ${ov > 0 ? ov + ' Overdue' : 'All Clear'}</div>
        <div class="kpi-ico">📅</div>
        <div class="kpi-v">${ov}<small> visits</small></div>
        <div class="kpi-l">Overdue Inspections</div>
      </div>
    </div>
    <div class="ep-st">Projects Overview</div>
    <div class="tbl-wrap">
      <div class="tbl-hdr"><span class="tbl-ttl">All Active & Pending Projects</span></div>
      <table>
        <thead><tr><th>Project</th><th>Client</th><th>Type</th><th>Progress</th><th>Deadline</th><th>Status</th></tr></thead>
        <tbody>${PROJECTS.map(p => `<tr>
          <td class="td-nm">${p.name}</td>
          <td class="td-cl">${CREDS.client.find(c => c.id === p.client)?.name || p.client}</td>
          <td>${p.type}</td>
          <td><div class="prog"><div class="prog-bar"><div class="prog-fill" style="width:${p.pct}%"></div></div><span class="prog-val">${p.pct}%</span></div></td>
          <td>${p.deadline}</td>
          <td>${badge(p.status)}</td>
        </tr>`).join('')}</tbody>
      </table>
    </div>
    <div class="ep-st">Upcoming Inspections</div>
    <div class="tbl-wrap">
      <table>
        <thead><tr><th>Project</th><th>Type</th><th>Date</th><th>Engineer</th><th>Status</th></tr></thead>
        <tbody>${SCHEDULE.slice(0, 4).map(s => `<tr>
          <td class="td-nm">${s.proj}</td>
          <td>${s.type}</td>
          <td style="color:${s.status === 'overdue' ? 'var(--cr3)' : 'var(--gld)'}">${s.date}</td>
          <td>${s.eng}</td>
          <td>${badge(s.status === 'overdue' ? 'hold' : s.status === 'upcoming' ? 'pending' : 'active')}</td>
        </tr>`).join('')}</tbody>
      </table>
    </div>`;
  }

  if (tab === 'projects') {
    return `
    <div class="ep-topbar">
      <div class="ep-greeting">All Projects</div>
      <div class="ep-datechip">Total: ${PROJECTS.length}</div>
    </div>
    <div class="tab-bar">
      <div class="tab-b on" onclick="filterProj('all',this)">All (${PROJECTS.length})</div>
      <div class="tab-b" onclick="filterProj('active',this)">Active</div>
      <div class="tab-b" onclick="filterProj('pending',this)">Pending</div>
      <div class="tab-b" onclick="filterProj('done',this)">Done</div>
      <div class="tab-b" onclick="filterProj('hold',this)">On Hold</div>
    </div>
    <div id="projList">${projectCards(PROJECTS)}</div>`;
  }

  if (tab === 'schedule') {
    const ov2 = SCHEDULE.filter(s => s.status === 'overdue').length;
    const up = SCHEDULE.filter(s => s.status === 'upcoming').length;
    const sc = SCHEDULE.filter(s => s.status === 'scheduled').length;
    return `
    <div class="ep-topbar"><div class="ep-greeting">Inspection Schedule</div><div class="ep-datechip">📅 ${ds}</div></div>
    <div class="mini-row">
      <div class="mc"><div class="mc-ico">⚠️</div><div><span class="mc-v">${ov2}</span><span class="mc-l">Overdue Visits</span></div></div>
      <div class="mc"><div class="mc-ico">📅</div><div><span class="mc-v">${up}</span><span class="mc-l">Upcoming (30 days)</span></div></div>
      <div class="mc"><div class="mc-ico">✅</div><div><span class="mc-v">${sc}</span><span class="mc-l">Scheduled</span></div></div>
    </div>
    <div class="tbl-wrap">
      <div class="tbl-hdr"><span class="tbl-ttl">Fire Inspection & Maintenance Schedule</span></div>
      <table>
        <thead><tr><th>#</th><th>Project</th><th>Visit Type</th><th>Date</th><th>Engineer</th><th>Notes</th><th>Status</th></tr></thead>
        <tbody>${SCHEDULE.map(s => `<tr>
          <td style="color:var(--txt2)">${s.id}</td>
          <td class="td-nm">${s.proj}</td>
          <td>${s.type}</td>
          <td style="color:${s.status === 'overdue' ? 'var(--cr3)' : 'var(--gld)'}">${s.date}</td>
          <td>${s.eng}</td>
          <td style="font-size:11.5px;max-width:160px">${s.notes}</td>
          <td>${badge(s.status === 'overdue' ? 'hold' : s.status === 'upcoming' ? 'pending' : 'active')}</td>
        </tr>`).join('')}</tbody>
      </table>
    </div>`;
  }

  if (tab === 'quotes') {
    const totApp = QUOTES.filter(q => q.status === 'approved').reduce((s, q) => s + q.amount, 0);
    const totPen = QUOTES.filter(q => q.status === 'pending').reduce((s, q) => s + q.amount, 0);
    return `
    <div class="ep-topbar"><div class="ep-greeting">Quotations</div><div class="ep-datechip">2025</div></div>
    <div class="kpi-grid">
      <div class="kpi-c" style="--kc1:var(--gld);--kc2:var(--gld2)"><div class="kpi-ico">📋</div><div class="kpi-v">${QUOTES.length}<small> total</small></div><div class="kpi-l">Quotations Issued</div></div>
      <div class="kpi-c" style="--kc1:#f39c12;--kc2:#e67e22"><div class="kpi-ico">⏳</div><div class="kpi-v">${QUOTES.filter(q => q.status === 'pending').length}</div><div class="kpi-l">Awaiting Approval</div></div>
      <div class="kpi-c" style="--kc1:#27ae60;--kc2:#2ecc71"><div class="kpi-ico">✅</div><div class="kpi-v">${fmt(totApp)}<small> KWD</small></div><div class="kpi-l">Approved Value</div></div>
      <div class="kpi-c" style="--kc1:#3498db;--kc2:#2980b9"><div class="kpi-ico">💰</div><div class="kpi-v">${fmt(totPen)}<small> KWD</small></div><div class="kpi-l">Pending Value</div></div>
    </div>
    <div class="tbl-wrap">
      <div class="tbl-hdr"><span class="tbl-ttl">Quotation Register</span></div>
      <table>
        <thead><tr><th>Ref #</th><th>Client</th><th>Service</th><th>Amount (KWD)</th><th>Date</th><th>Valid Until</th><th>Status</th></tr></thead>
        <tbody>${QUOTES.map(q => `<tr>
          <td class="td-cl">${q.id}</td>
          <td class="td-nm">${q.client}</td>
          <td>${q.service}</td>
          <td style="font-family:var(--dp);font-size:17px;color:var(--wh)">${fmt(q.amount)}</td>
          <td>${q.date}</td>
          <td>${q.valid}</td>
          <td>${badge(q.status === 'approved' ? 'active' : q.status === 'rejected' ? 'hold' : q.status === 'draft' ? 'done' : 'pending')}</td>
        </tr>`).join('')}</tbody>
      </table>
    </div>`;
  }

  if (tab === 'maintenance') {
    return `
    <div class="ep-topbar"><div class="ep-greeting">Maintenance Tracking</div><div class="ep-datechip">550+ Projects</div></div>
    <div class="tbl-wrap">
      <div class="tbl-hdr"><span class="tbl-ttl">Maintenance Contracts & Visit Log</span></div>
      <table>
        <thead><tr><th>Project</th><th>Client</th><th>Last Visit</th><th>Next Due</th><th>Completion</th><th>Status</th></tr></thead>
        <tbody>${PROJECTS.map((p, i) => `<tr>
          <td class="td-nm">${p.name}</td>
          <td class="td-cl">${CREDS.client.find(c => c.id === p.client)?.name || p.client}</td>
          <td>2025-0${Math.min(2 + i, 9)}-10</td>
          <td style="color:var(--gld)">2025-0${Math.min(4 + i, 9)}-10</td>
          <td><div class="prog"><div class="prog-bar"><div class="prog-fill" style="width:${p.pct}%"></div></div><span class="prog-val">${p.pct}%</span></div></td>
          <td>${badge(p.status === 'done' ? 'active' : 'pending')}</td>
        </tr>`).join('')}</tbody>
      </table>
    </div>`;
  }

  if (tab === 'reports') {
    const totV = PROJECTS.reduce((s, p) => s + p.contract, 0);
    const totC = PROJECTS.reduce((s, p) => s + p.collected, 0);
    const totD = PROJECTS.reduce((s, p) => s + p.due, 0);
    const totR = PROJECTS.reduce((s, p) => s + p.remaining, 0);
    return `
    <div class="ep-topbar"><div class="ep-greeting">Financial Reports</div><div class="ep-datechip">Q1–Q2 2025</div></div>
    <div class="kpi-grid">
      <div class="kpi-c" style="--kc1:var(--gld);--kc2:var(--gld2)"><div class="kpi-ico">📊</div><div class="kpi-v">${fmt(totV)}<small> KWD</small></div><div class="kpi-l">Total Contract Value</div></div>
      <div class="kpi-c" style="--kc1:#27ae60;--kc2:#2ecc71"><div class="kpi-ico">💳</div><div class="kpi-v">${fmt(totC)}<small> KWD</small></div><div class="kpi-l">Total Collected</div></div>
      <div class="kpi-c" style="--kc1:var(--cr);--kc2:var(--cr3)"><div class="kpi-ico">⚠️</div><div class="kpi-v">${fmt(totD)}<small> KWD</small></div><div class="kpi-l">Total Due</div></div>
      <div class="kpi-c" style="--kc1:#3498db;--kc2:#2980b9"><div class="kpi-ico">📅</div><div class="kpi-v">${fmt(totR)}<small> KWD</small></div><div class="kpi-l">Total Remaining</div></div>
    </div>
    <div class="tbl-wrap">
      <div class="tbl-hdr"><span class="tbl-ttl">Project Financial Summary</span></div>
      <table>
        <thead><tr><th>Project</th><th>Contract (KWD)</th><th>Collected</th><th>Amount Due</th><th>Remaining</th><th>% Collected</th></tr></thead>
        <tbody>
          ${PROJECTS.map(p => `<tr>
            <td class="td-nm">${p.name}</td>
            <td class="td-cl" style="font-family:var(--dp);font-size:16px">${fmt(p.contract)}</td>
            <td style="color:#27ae60">${fmt(p.collected)}</td>
            <td style="color:${p.due > 0 ? 'var(--cr3)' : 'var(--slv)'}">${fmt(p.due)}</td>
            <td style="color:#3498db">${fmt(p.remaining)}</td>
            <td><div class="prog"><div class="prog-bar"><div class="prog-fill" style="width:${Math.round(p.collected/p.contract*100)}%;background:linear-gradient(90deg,#27ae60,#2ecc71)"></div></div><span class="prog-val">${Math.round(p.collected/p.contract*100)}%</span></div></td>
          </tr>`).join('')}
          <tr style="border-top:2px solid var(--cr)">
            <td style="color:var(--wh);font-weight:600">TOTAL</td>
            <td class="td-cl" style="font-family:var(--dp);font-size:17px">${fmt(totV)}</td>
            <td style="color:#27ae60;font-family:var(--dp);font-size:16px">${fmt(totC)}</td>
            <td style="color:var(--cr3);font-family:var(--dp);font-size:16px">${fmt(totD)}</td>
            <td style="color:#3498db;font-family:var(--dp);font-size:16px">${fmt(totR)}</td>
            <td style="color:var(--wh)">${Math.round(totC/totV*100)}%</td>
          </tr>
        </tbody>
      </table>
    </div>`;
  }
  return '<p style="color:var(--slv);padding:40px">Section coming soon.</p>';
}

function badge(s) {
  const m = { active: ['bdg-a', 'ACTIVE'], pending: ['bdg-p', 'PENDING'], done: ['bdg-d', 'COMPLETED'], hold: ['bdg-h', 'ON HOLD'], approved: ['bdg-a', 'APPROVED'], rejected: ['bdg-h', 'REJECTED'], draft: ['bdg-w', 'DRAFT'] };
  const [cls, lbl] = m[s] || ['bdg-w', s.toUpperCase()];
  return `<span class="bdg ${cls}">${lbl}</span>`;
}

function projectCards(list) {
  return list.map(p => `
  <div class="pdc">
    <div class="pdc-hdr">
      <div>
        <div class="pdc-ttl">${p.name}</div>
        <div class="pdc-cl">${CREDS.client.find(c => c.id === p.client)?.name || p.client}</div>
      </div>
      ${badge(p.status)}
    </div>
    <div class="pdc-meta">
      <div><span class="pdc-ml">Type</span><span class="pdc-mv">${p.type}</span></div>
      <div><span class="pdc-ml">Engineer</span><span class="pdc-mv">${p.eng}</span></div>
      <div><span class="pdc-ml">Start</span><span class="pdc-mv">${p.start}</span></div>
      <div><span class="pdc-ml">Deadline</span><span class="pdc-mv">${p.deadline}</span></div>
    </div>
    <div>
      <div class="pdc-prog-hdr"><span class="pdc-prog-lbl">Overall Completion</span><span class="pdc-prog-pct">${p.pct}%</span></div>
      <div class="pdc-bigbar"><div class="pdc-bigfill" style="width:${p.pct}%"></div></div>
    </div>
    <div class="phases-row">
      ${p.phases.map((ph, i) => `<div class="ph ${i < p.phaseDone ? 'done' : i === p.phaseActive ? 'cur' : 'wait'}">
        <span class="ph-ico">${i < p.phaseDone ? '✅' : i === p.phaseActive ? '⚙️' : '⏳'}</span>
        <span class="ph-nm">${ph}</span>
      </div>`).join('')}
    </div>
    <div class="pay-detail-grid">
      <div class="pdg-item"><span class="pdg-l">Contract</span><span class="pdg-v" style="color:var(--gld)">${fmt(p.contract)} KWD</span></div>
      <div class="pdg-item"><span class="pdg-l">Collected</span><span class="pdg-v" style="color:#27ae60">${fmt(p.collected)} KWD</span></div>
      <div class="pdg-item"><span class="pdg-l">Due</span><span class="pdg-v" style="color:${p.due > 0 ? 'var(--cr3)' : 'var(--slv)'}">${fmt(p.due)} KWD${p.due > 0 ? ' ⚠️' : ''}</span></div>
    </div>
  </div>`).join('');
}

function filterProj(status, btn) {
  document.querySelectorAll('.tab-b').forEach(b => b.classList.remove('on'));
  btn.classList.add('on');
  const list = status === 'all' ? PROJECTS : PROJECTS.filter(p => p.status === status);
  document.getElementById('projList').innerHTML = projectCards(list);
}

/* ══════════════════════════
   CLIENT PORTAL
══════════════════════════ */
function renderClient(clientId) {
  const myProjects = PROJECTS.filter(p => p.client === clientId);
  const totV = myProjects.reduce((s, p) => s + p.contract, 0);
  const totC = myProjects.reduce((s, p) => s + p.collected, 0);
  const totD = myProjects.reduce((s, p) => s + p.due, 0);
  const totR = myProjects.reduce((s, p) => s + p.remaining, 0);

  const html = `
  <div class="pay-cards">
    <div class="pay-c total"><span class="pc-lbl">Total Contract Value</span><div class="pc-v">${fmt(totV)} <small>KWD</small></div><div class="pc-sub">${myProjects.length} project${myProjects.length > 1 ? 's' : ''}</div></div>
    <div class="pay-c coll"><span class="pc-lbl">Payments Collected</span><div class="pc-v">${fmt(totC)} <small>KWD</small></div><div class="pc-sub">${Math.round(totC / totV * 100)}% of contract</div></div>
    <div class="pay-c due"><span class="pc-lbl">Amount Due Now</span><div class="pc-v">${fmt(totD)} <small>KWD</small></div><div class="pc-sub">${totD > 0 ? '⚠️ Payment Required' : '✓ No Pending'}</div></div>
    <div class="pay-c rem"><span class="pc-lbl">Remaining Balance</span><div class="pc-v">${fmt(totR)} <small>KWD</small></div><div class="pc-sub">Future milestones</div></div>
  </div>

  ${myProjects.length === 0 ? '<div style="text-align:center;padding:60px;color:var(--slv)">No active projects found.</div>' :
    myProjects.map(p => `
  <div class="pdc">
    <div class="pdc-hdr">
      <div>
        <div class="pdc-ttl">${p.name}</div>
        <div class="pdc-cl">Project ID: ${p.id} &nbsp;|&nbsp; ${p.type}</div>
      </div>
      ${badge(p.status)}
    </div>
    <div class="pdc-meta">
      <div><span class="pdc-ml">Start Date</span><span class="pdc-mv">${p.start}</span></div>
      <div><span class="pdc-ml">Completion Target</span><span class="pdc-mv">${p.deadline}</span></div>
      <div><span class="pdc-ml">Site Engineer</span><span class="pdc-mv">${p.eng}</span></div>
      <div><span class="pdc-ml">System Type</span><span class="pdc-mv">${p.type}</span></div>
    </div>
    <div>
      <div class="pdc-prog-hdr"><span class="pdc-prog-lbl">Work Completion</span><span class="pdc-prog-pct">${p.pct}%</span></div>
      <div class="pdc-bigbar"><div class="pdc-bigfill" style="width:${p.pct}%"></div></div>
    </div>
    <div class="phases-row">
      ${p.phases.map((ph, i) => `<div class="ph ${i < p.phaseDone ? 'done' : i === p.phaseActive ? 'cur' : 'wait'}">
        <span class="ph-ico">${i < p.phaseDone ? '✅' : i === p.phaseActive ? '⚙️' : '⏳'}</span>
        <span class="ph-nm">${ph}</span>
      </div>`).join('')}
    </div>
    <div style="margin-top:18px">
      <div style="font-size:9px;letter-spacing:3px;text-transform:uppercase;color:var(--txt2);margin-bottom:11px">Financial Summary</div>
      <div class="pay-detail-grid" style="grid-template-columns:repeat(3,1fr)">
        <div class="pdg-item" style="background:rgba(201,168,76,.05);border-color:rgba(201,168,76,.18)">
          <span class="pdg-l">Contract Value</span>
          <span class="pdg-v" style="color:var(--gld);font-family:var(--dp);font-size:22px">${fmt(p.contract)} <span style="font-size:12px;color:var(--slv)">KWD</span></span>
        </div>
        <div class="pdg-item" style="background:rgba(39,174,96,.05);border-color:rgba(39,174,96,.18)">
          <span class="pdg-l">Payments Received</span>
          <span class="pdg-v" style="color:#27ae60;font-family:var(--dp);font-size:22px">${fmt(p.collected)} <span style="font-size:12px;color:var(--slv)">KWD</span></span>
        </div>
        <div class="pdg-item" style="background:rgba(139,21,32,${p.due > 0 ? '.07' : '.03'});border-color:rgba(139,21,32,${p.due > 0 ? '.25' : '.1'})">
          <span class="pdg-l">Amount Due</span>
          <span class="pdg-v" style="color:${p.due > 0 ? 'var(--cr3)' : '#27ae60'};font-family:var(--dp);font-size:22px">${fmt(p.due)} <span style="font-size:12px;color:var(--slv)">KWD</span></span>
          ${p.due > 0 ? '<div style="font-size:10px;color:var(--cr3);margin-top:5px">⚠️ Payment Required</div>' : ''}
        </div>
        <div class="pdg-item" style="background:rgba(52,152,219,.05);border-color:rgba(52,152,219,.18)">
          <span class="pdg-l">Remaining Balance</span>
          <span class="pdg-v" style="color:#3498db;font-family:var(--dp);font-size:22px">${fmt(p.remaining)} <span style="font-size:12px;color:var(--slv)">KWD</span></span>
        </div>
        <div class="pdg-item">
          <span class="pdg-l">Work Progress</span>
          <div class="prog" style="margin-top:10px"><div class="prog-bar"><div class="prog-fill" style="width:${p.pct}%"></div></div><span class="prog-val">${p.pct}%</span></div>
        </div>
        <div class="pdg-item">
          <span class="pdg-l">Financial Progress</span>
          <div class="prog" style="margin-top:10px"><div class="prog-bar"><div class="prog-fill" style="width:${Math.round(p.collected/p.contract*100)}%;background:linear-gradient(90deg,#27ae60,#2ecc71)"></div></div><span class="prog-val">${Math.round(p.collected/p.contract*100)}%</span></div>
        </div>
      </div>
    </div>
    <div class="notes-sec">
      <div class="notes-ttl">Project Updates & Notes</div>
      <div id="notesList_${p.id}">
        ${p.notes.map(n => `<div class="note-item"><div class="note-date">📌 ${n.date}</div><div class="note-text">${n.text}</div></div>`).join('')}
      </div>
      <div class="note-add">
        <textarea id="noteIn_${p.id}" placeholder="Add a note, question, or observation..."></textarea>
        <button class="note-add-btn" onclick="addNote('${p.id}')">+ Add Note</button>
      </div>
    </div>
  </div>`).join('')}`;

  document.getElementById('cpContent').innerHTML = html;
}

function addNote(pid) {
  const inp = document.getElementById('noteIn_' + pid);
  const txt = inp.value.trim();
  if (!txt) return;
  const p = PROJECTS.find(pr => pr.id === pid);
  if (p) {
    const today = new Date().toISOString().split('T')[0];
    p.notes.unshift({ date: today, text: txt });
    const el = document.createElement('div');
    el.className = 'note-item';
    el.style.animation = 'lpop 0.3s ease both';
    el.innerHTML = `<div class="note-date">📌 ${today}</div><div class="note-text">${txt}</div>`;
    document.getElementById('notesList_' + pid).prepend(el);
    inp.value = '';
  }
}

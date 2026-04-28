// --- Initial State and Data ---
let currentUser = JSON.parse(localStorage.getItem('mkslb_user'));
let theme = localStorage.getItem('mkslb_theme') || 'green';

let finance = JSON.parse(localStorage.getItem('mkslb_finance')) || {
  toyyib: 1250.00,
  bank: 8400.00,
  pembangunan: 15000.00
};

let defaultProjects = [
  {
    id: "p_kubah",
    name: "Penukaran Kubah & Repair Bumbung",
    target: 150000,
    current: 1000,
    status: "Urgent"
  },
  {
    id: "p_aircond",
    name: "Upgrade & Servis Air-Cond 4.0HP",
    target: 25000,
    current: 1000,
    status: "Maintenance"
  }
];

let projects = JSON.parse(localStorage.getItem('mkslb_projects')) || defaultProjects;

// --- DOM Elements ---
const loginView = document.getElementById('login-view');
const appView = document.getElementById('app-view');
const loginForm = document.getElementById('login-form');
const loginError = document.getElementById('login-error');
const currentUserName = document.getElementById('current-user-name');
const logoutBtn = document.getElementById('logout-btn');

const viewDashboard = document.getElementById('view-dashboard');
const viewInfaq365 = document.getElementById('view-infaq365');
const navBtns = document.querySelectorAll('.nav-btn');

const addProjectBtn = document.getElementById('add-project-btn');
const addProjectForm = document.getElementById('add-project-form');
const formNewProject = document.getElementById('form-new-project');
const cancelProjectBtn = document.getElementById('cancel-project-btn');
const projectsList = document.getElementById('projects-list');
const toastContainer = document.getElementById('toast-container');

// --- Initialization ---
function init() {
  applyTheme(theme);
  
  if (currentUser) {
    showApp();
  } else {
    showLogin();
  }

  // Setup Event Listeners
  loginForm.addEventListener('submit', handleLogin);
  logoutBtn.addEventListener('click', handleLogout);
  
  document.querySelectorAll('.theme-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const selectedTheme = e.target.getAttribute('data-set-theme');
      applyTheme(selectedTheme);
    });
  });

  navBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      navBtns.forEach(b => b.classList.remove('active'));
      e.target.classList.add('active');
      const navTarget = e.target.getAttribute('data-nav');
      switchView(navTarget);
    });
  });

  addProjectBtn.addEventListener('click', () => {
    addProjectForm.classList.remove('hidden');
  });

  cancelProjectBtn.addEventListener('click', () => {
    addProjectForm.classList.add('hidden');
    formNewProject.reset();
  });

  formNewProject.addEventListener('submit', handleAddProject);
}

// --- Auth Functions ---
async function handleLogin(e) {
  e.preventDefault();
  loginError.classList.add('hidden');
  
  const idInput = document.getElementById('login-id').value.trim().toUpperCase();
  const icInput = document.getElementById('login-ic').value.trim();

  try {
    // Fetch users.json (Allowed because of CORS bypass flags in Chromium)
    const response = await fetch('./users.json');
    if (!response.ok) throw new Error("Gagal membaca fail users.json");
    
    const users = await response.json();
    const user = users.find(u => u.id === idInput && u.ic === icInput);

    if (user) {
      currentUser = { id: user.id, name: user.name, role: user.role };
      localStorage.setItem('mkslb_user', JSON.stringify(currentUser));
      showToast('success', `Selamat Datang ${user.name}`);
      showApp();
    } else {
      loginError.classList.remove('hidden');
    }
  } catch (err) {
    loginError.innerText = "Sistem gagal akses data. Pastikan anda menggunakan fail .bat";
    loginError.classList.remove('hidden');
    console.error(err);
  }
}

function handleLogout() {
  currentUser = null;
  localStorage.removeItem('mkslb_user');
  showLogin();
}

// --- UI / Navigation ---
function showLogin() {
  loginView.classList.remove('hidden');
  appView.classList.add('hidden');
  loginForm.reset();
}

function showApp() {
  loginView.classList.add('hidden');
  appView.classList.remove('hidden');
  currentUserName.innerText = `${currentUser.name} (${currentUser.id})`;
  
  if (currentUser.role === 'admin') {
    addProjectBtn.classList.remove('hidden');
  } else {
    addProjectBtn.classList.add('hidden');
  }

  updateDashboardUI();
  renderProjects();
}

function switchView(viewName) {
  viewDashboard.classList.add('hidden');
  viewInfaq365.classList.add('hidden');
  
  if (viewName === 'dashboard') viewDashboard.classList.remove('hidden');
  if (viewName === 'infaq365') viewInfaq365.classList.remove('hidden');
}

function applyTheme(newTheme) {
  theme = newTheme;
  document.body.setAttribute('data-theme', theme);
  localStorage.setItem('mkslb_theme', theme);
}

// --- Dashboard & Data ---
function updateDashboardUI() {
  document.getElementById('val-toyyib').innerText = finance.toyyib.toFixed(2);
  document.getElementById('val-bank').innerText = finance.bank.toFixed(2);
  document.getElementById('val-pembangunan').innerText = finance.pembangunan.toFixed(2);
  
  const total = finance.toyyib + finance.bank + finance.pembangunan;
  document.getElementById('grand-total').innerText = total.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  
  localStorage.setItem('mkslb_finance', JSON.stringify(finance));
}

window.updateFund = function(category) {
  if (currentUser.role !== 'admin') {
    showToast('error', 'Hanya Admin boleh mengemas kini kutipan.');
    return;
  }
  
  const amountStr = prompt(`Masukkan jumlah kutipan baharu untuk ${category.toUpperCase()} (RM):`);
  const amount = parseFloat(amountStr);
  
  if (!isNaN(amount) && amount > 0) {
    finance[category] += amount;
    updateDashboardUI();
    showToast('success', `Berjaya menambah RM${amount} ke dalam tabung ${category}`);
  }
};

window.infaq365 = function(plan) {
  const amount = plan === 'daily' ? 1.00 : 365.00;
  if (confirm(`Sahkan Infaq sebanyak RM${amount.toFixed(2)}?`)) {
    finance.pembangunan += amount;
    updateDashboardUI();
    showToast('success', 'Alhamdulillah. Infaq 365 anda telah direkodkan.');
  }
};

// --- Projects ---
function renderProjects() {
  projectsList.innerHTML = '';
  
  projects.forEach(proj => {
    const percentage = Math.min((proj.current / proj.target) * 100, 100);
    
    let statusClass = 'status-active';
    if(proj.status === 'Urgent') statusClass = 'status-urgent';
    if(proj.status === 'Maintenance') statusClass = 'status-maintenance';

    const row = document.createElement('div');
    row.className = 'project-row';
    row.innerHTML = `
      <div class="flex-1">
        <div class="flex items-center gap-4 mb-2">
          <h4 class="italic text-accent">${proj.name}</h4>
          <span class="status-badge ${statusClass}">${proj.status}</span>
        </div>
        <div class="font-sans text-xs opacity-60 mb-2">Sasaran: RM${proj.target.toLocaleString()}</div>
        <div class="progress-bar-bg">
          <div class="progress-bar-fill" style="width: ${percentage}%; background-color: var(--accent-color);"></div>
        </div>
        <div class="font-sans text-xs opacity-80 mt-2 text-right">Terkumpul: RM${proj.current.toLocaleString()} (${percentage.toFixed(1)}%)</div>
      </div>
      <div>
        <button class="btn-primary text-xs" onclick="infaqProject('${proj.id}')">Infaq Khas</button>
      </div>
    `;
    projectsList.appendChild(row);
  });
}

function handleAddProject(e) {
  e.preventDefault();
  
  const name = document.getElementById('proj-name').value;
  const target = parseFloat(document.getElementById('proj-target').value);
  const current = parseFloat(document.getElementById('proj-current').value) || 0;
  const status = document.getElementById('proj-status').value;
  
  const newProj = {
    id: `p_${Date.now()}`,
    name,
    target,
    current,
    status
  };
  
  projects.push(newProj);
  localStorage.setItem('mkslb_projects', JSON.stringify(projects));
  
  addProjectForm.classList.add('hidden');
  formNewProject.reset();
  renderProjects();
  showToast('success', `Projek ${name} berjaya ditambah (Lokal)`);
}

window.infaqProject = function(id) {
  const proj = projects.find(p => p.id === id);
  if (!proj) return;
  
  const amountStr = prompt(`Infaq untuk ${proj.name} (RM):`);
  const amount = parseFloat(amountStr);
  
  if (!isNaN(amount) && amount > 0) {
    proj.current += amount;
    localStorage.setItem('mkslb_projects', JSON.stringify(projects));
    renderProjects();
    showToast('success', `Alhamdulillah. Infaq RM${amount} untuk projek ini diterima.`);
  }
};

// --- Utils ---
function showToast(type, message) {
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.innerHTML = `
    <div style="color: ${type === 'success' ? 'var(--success-color)' : 'var(--danger-color)'}">●</div>
    <div>${message}</div>
  `;
  
  toastContainer.appendChild(toast);
  
  setTimeout(() => {
    if(toast.parentElement) {
      toast.remove();
    }
  }, 5000);
}

// Boot
window.onload = init;

// Service Worker Registration
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js')
      .then(reg => console.log('Service Worker Registered', reg))
      .catch(err => console.log('Service Worker registration failed', err));
  });
}


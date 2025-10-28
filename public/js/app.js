// app.js - Client-side logic for Twig + PHP templates.
// Uses localStorage for session (key: ticketapp_session) and ticket storage (ticketapp_tickets).
// Mirrors behavior in React and Vue versions.

// Navigation helpers
function navigate(path){ 
  if (window.location.pathname === path) return;
  history.pushState({}, '', path);
  location.assign(path);
}

function logout(){ localStorage.removeItem('ticketapp_session'); navigate('/'); }

// Auth form handler (login/signup)
function authSubmit(e, signup){
  e.preventDefault();
  const emailEl = document.getElementById('email');
  const passwordEl = document.getElementById('password');
  const err = document.getElementById('err');
  if(!emailEl || !passwordEl) return;
  const email = emailEl.value.trim();
  const password = passwordEl.value.trim();
  if(!email || !password){ if(err){ err.style.display='block'; err.textContent='Please fill all required fields'; } return; }
  if(!signup && password !== 'password123'){ if(err){ err.style.display='block'; err.textContent='Invalid credentials — try password123'; } return; }
  if(signup) localStorage.setItem('ticketapp_user', JSON.stringify({ email }));
  // set session
  localStorage.setItem('ticketapp_session', 'token_' + Date.now());
  // redirect to dashboard
  window.location.href = '/dashboard';
}

// Ticket CRUD utilities
function loadTickets(){ return JSON.parse(localStorage.getItem('ticketapp_tickets') || '[]'); }
function saveTickets(tickets){ localStorage.setItem('ticketapp_tickets', JSON.stringify(tickets)); }

function renderDashboardStats(){ 
  const tickets = loadTickets();
  const total = tickets.length;
  const open = tickets.filter(t => t.status === 'open').length;
  const resolved = tickets.filter(t => t.status === 'closed').length;
  const totalEl = document.getElementById('stat-total');
  const openEl = document.getElementById('stat-open');
  const resolvedEl = document.getElementById('stat-resolved');
  if(totalEl) totalEl.textContent = total;
  if(openEl) openEl.textContent = open;
  if(resolvedEl) resolvedEl.textContent = resolved;
}

function renderTicketList(){
  const listEl = document.getElementById('ticket-list');
  if(!listEl) return;
  const tickets = loadTickets();
  if(tickets.length === 0){ listEl.innerHTML = '<div class="card">No tickets yet</div>'; return; }
  listEl.innerHTML = tickets.map((t, i) => `
    <article class="ticket card">
      <div class="ticket-head"><h4>${t.title}</h4><span class="tag ${t.status}">${t.status}</span></div>
      <p>${t.description || ''}</p>
      <div class="ticket-actions">
        <button onclick="startEdit(${i})">Edit</button>
        <button onclick="deleteTicket(${i})">Delete</button>
      </div>
    </article>
  `).join('');
}

function createTicket(){
  const title = document.getElementById('t_title')?.value.trim();
  const status = document.getElementById('t_status')?.value;
  const desc = document.getElementById('t_desc')?.value.trim();
  const msg = document.getElementById('msg');
  if(!title){ if(msg){ msg.style.display='block'; msg.textContent='Title is required'; } return; }
  if(!['open','in_progress','closed'].includes(status)){ if(msg){ msg.style.display='block'; msg.textContent='Invalid status'; } return; }
  const d = loadTickets();
  d.unshift({ id: Date.now(), title, status, description: desc });
  saveTickets(d);
  if(msg){ msg.style.display='block'; msg.textContent='Ticket created'; }
  setTimeout(() => { window.location.href = '/tickets'; }, 500);
}

function deleteTicket(i){
  if(!confirm('Delete this ticket?')) return;
  const d = loadTickets();
  d.splice(i, 1);
  saveTickets(d);
  window.location.reload();
}

function startEdit(i){
  const d = loadTickets();
  const t = d[i];
  const title = prompt('Edit title', t.title);
  if(title === null) return;
  const status = prompt('Edit status (open,in_progress,closed)', t.status);
  if(!['open','in_progress','closed'].includes(status)){ alert('Invalid status'); return; }
  t.title = title;
  t.status = status;
  d[i] = t;
  saveTickets(d);
  window.location.reload();
}

// Protect pages: dashboard and tickets require session token
(function protectRoutes(){
  const path = window.location.pathname;
  if(['/dashboard', '/tickets'].includes(path) && !localStorage.getItem('ticketapp_session')){
    window.location.href = '/auth/login';
  }
  if(path === '/dashboard'){ renderDashboardStats(); }
  if(path === '/tickets'){ renderTicketList(); const createBtn = document.getElementById('create-btn'); if(createBtn) createBtn.addEventListener('click', createTicket); }
})();

window.addEventListener('popstate', function(e){});

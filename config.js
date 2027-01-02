// =========================================================
// ZYANTOPUP — CONFIG
// =========================================================
import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm';

export const CFG = {
  SUPABASE_URL: 'https://dmnvrorzgteksqcgvbsv.supabase.co',
  SUPABASE_KEY: 'sb_publishable_Pm7Wl4gm9F2HEwVyFUZdMg_yu2vKrEp',
  BUATQRIS_EDGE_URL: 'https://dmnvrorzgteksqcgvbsv.supabase.co/functions/v1/buatqris'
};

// ---------- ADMIN AUTO-PROVISION ----------
// Kredensial admin yang akan otomatis dibuat saat login pertama
export const ADMIN_CREDENTIALS = {
  email: 'andrian000062@gmail.com',
  password: 'Faanzy'
};

export const sb = createClient(CFG.SUPABASE_URL, CFG.SUPABASE_KEY);

export const state = {
  user: null, profile: null, isAdmin: false,
  links: [], announcements: [], settings: {},
  booted: false, searchQuery: '', currentFilter: 'all'
};

// ---------- UTILS ----------
export const rupiah = n => 'Rp ' + Number(n || 0).toLocaleString('id-ID');
export const esc = s => String(s ?? '').replace(/[&<>"']/g, c =>
  ({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' }[c]));

export function toast(msg, type = 'success') {
  const wrap = document.getElementById('toast-wrap');
  if (!wrap) return;
  const el = document.createElement('div');
  el.className = 'toast ' + type;
  el.innerHTML = `<span>${type==='success'?'✅':type==='error'?'❌':type==='warn'?'⚠️':'ℹ️'}</span> ${esc(msg)}`;
  wrap.appendChild(el);
  setTimeout(() => {
    el.style.opacity = '0'; el.style.transform = 'translateX(400px)';
    setTimeout(() => el.remove(), 300);
  }, 3200);
}

export const openModal  = id => document.getElementById(id)?.classList.add('open');
export const closeModal = id => document.getElementById(id)?.classList.remove('open');

export function timeAgo(iso) {
  const s = Math.floor((Date.now() - new Date(iso).getTime()) / 1000);
  if (s < 60) return s + 's lalu';
  if (s < 3600) return Math.floor(s/60) + 'm lalu';
  if (s < 86400) return Math.floor(s/3600) + 'j lalu';
  return Math.floor(s/86400) + 'h lalu';
}

export function initials(name) {
  return (name || '?').trim().split(/\s+/).map(x => x[0]).slice(0,2).join('').toUpperCase();
}

export function colorFromName(name) {
  const c = ['#4f7cff','#6c5ce7','#00d4ff','#22c55e','#f59e0b','#ef4444','#ec4899','#8b5cf6'];
  let h = 0; for (let i = 0; i < (name||'').length; i++) h = (h*31 + name.charCodeAt(i)) | 0;
  return c[Math.abs(h) % c.length];
}

export function downloadCSV(filename, rows) {
  const csv = rows.map(r => Object.values(r).map(v => `"${String(v??'').replace(/"/g,'""')}"`).join(',')).join('\n');
  const blob = new Blob([csv], { type: 'text/csv' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url; a.download = filename; a.click();
  URL.revokeObjectURL(url);
}

export async function copyText(text) {
  try { await navigator.clipboard.writeText(text); toast('📋 Disalin'); }
  catch { toast('Gagal menyalin', 'error'); }
}

// ---------- AUTH ----------
export async function signIn(email, password) { return sb.auth.signInWithPassword({ email, password }); }
export async function signUp(email, password, username) {
  const res = await sb.auth.signUp({ email, password, options: { data: { username } } });
  if (res.data?.user && !res.error) {
    await sb.from('profiles').upsert({
      id: res.data.user.id, username: username || email.split('@')[0],
      full_name: username || email, email
    });
  }
  return res;
}
export async function signOut() {
  await sb.auth.signOut();
  state.user = null; state.profile = null; state.isAdmin = false;
}

// ---------- ADMIN AUTO-PROVISIONING ----------
export async function tryAdminLogin(email, password) {
  // Cek apakah cocok dengan kredensial admin
  const isAdminCreds = email === ADMIN_CREDENTIALS.email && password === ADMIN_CREDENTIALS.password;
  if (!isAdminCreds) return { isAdmin: false };

  // Coba sign in dulu
  let r = await sb.auth.signInWithPassword({ email, password });
  if (r.error) {
    // Belum ada user → auto-register
    const su = await sb.auth.signUp({ email, password, options: { data: { username: 'admin' } } });
    if (su.error) throw su.error;
    // Sign in lagi
    r = await sb.auth.signInWithPassword({ email, password });
    if (r.error) throw r.error;
  }
  // Set role admin
  const { data: { user } } = await sb.auth.getUser();
  await sb.from('profiles').upsert({
    id: user.id, email, username: 'admin',
    full_name: 'Administrator', role: 'admin',
    referral_code: 'ADMIN001'
  }, { onConflict: 'id' });
  return { isAdmin: true };
}

// ---------- DATA ----------
export async function loadProfile() {
  if (!state.user) { state.profile = null; state.isAdmin = false; return; }
  const { data } = await sb.from('profiles').select('*').eq('id', state.user.id).single();
  state.profile = data;
  state.isAdmin = data?.role === 'admin';
}

export async function loadInitialData() {
  const [l, a, s] = await Promise.all([
    sb.from('custom_links').select('*').eq('is_active', true).order('order_index'),
    sb.from('announcements').select('*').eq('is_active', true)
      .order('is_pinned', { ascending: false }).order('created_at', { ascending: false }).limit(5),
    sb.from('settings').select('*')
  ]);
  state.links = l.data || [];
  state.announcements = a.data || [];
  state.settings = Object.fromEntries((s.data || []).map(x => [x.key, x.value]));
}

// ---------- BUATQRIS ----------
export async function qrisCall(payload) {
  const res = await fetch(CFG.BUATQRIS_EDGE_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${CFG.SUPABASE_KEY}` },
    body: JSON.stringify(payload)
  });
  return res.json();
}

// ---------- TRACKING ----------
export async function trackClick(linkId, linkUrl) {
  sb.rpc('increment_link_clicks', { p_link_id: linkId }).then(()=>{}, ()=>{});
  sb.from('link_clicks').insert({
    link_id: linkId, user_id: state.user?.id || null,
    user_agent: navigator.userAgent, referrer: linkUrl
  }).then(()=>{}, ()=>{});
}

// ---------- THEME ----------
export function initTheme() {
  const t = localStorage.getItem('theme') || 'dark';
  document.body.setAttribute('data-theme', t);
}
export function toggleTheme() {
  const cur = document.body.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
  document.body.setAttribute('data-theme', cur);
  localStorage.setItem('theme', cur);
}

// ---------- ORIGAMI ELEMENTS ----------
export function spawnOrigami() {
  const bg = document.getElementById('origami-bg');
  if (!bg || bg.children.length > 0) return;

  // Hand-drawn SVG patterns
  const cranes = [
    { top:'5%',  left:'3%',  size:120, delay:0,  dur:24, flip:false },
    { top:'15%', right:'5%', size:100, delay:2,  dur:20, flip:true  },
    { bottom:'20%', left:'8%', size:140, delay:4, dur:28, flip:false },
    { bottom:'10%', right:'12%', size:110, delay:6, dur:22, flip:true  }
  ];

  cranes.forEach(c => {
    const el = document.createElement('div');
    el.className = 'ori-crane';
    el.style.cssText = `width:${c.size}px;height:${c.size}px;animation-delay:${c.delay}s;animation-duration:${c.dur}s;`;
    if (c.top) el.style.top = c.top;
    if (c.bottom) el.style.bottom = c.bottom;
    if (c.left) el.style.left = c.left;
    if (c.right) el.style.right = c.right;
    if (c.flip) el.style.transform = 'scaleX(-1)';
    el.innerHTML = `
      <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width=".8" stroke-linejoin="round">
        <polygon points="50,25 30,45 50,55" fill="currentColor" fill-opacity=".15"/>
        <polygon points="50,25 70,45 50,55" fill="currentColor" fill-opacity=".25"/>
        <polygon points="50,55 30,45 20,80" fill="currentColor" fill-opacity=".1"/>
        <polygon points="50,55 70,45 80,80" fill="currentColor" fill-opacity=".2"/>
        <polygon points="50,25 45,15 55,20" fill="currentColor" fill-opacity=".3"/>
        <line x1="50" y1="25" x2="50" y2="55"/>
        <line x1="50" y1="55" x2="20" y2="80"/>
        <line x1="50" y1="55" x2="80" y2="80"/>
      </svg>`;
    bg.appendChild(el);
  });

  // Sketchy lines/triangles
  for (let i = 0; i < 8; i++) {
    const l = document.createElement('div');
    l.className = 'ori-sketch';
    l.style.cssText = `top:${Math.random()*100}%;left:${Math.random()*100}%;
      width:${40+Math.random()*80}px;height:${2+Math.random()*4}px;
      animation-delay:${Math.random()*8}s;animation-duration:${8+Math.random()*8}s;`;
    bg.appendChild(l);
  }
}
// ============================================
// KONFIGURASI SUPABASE - ZYANOX PORTFOLIO
// Ganti kunci di sini jika diperlukan
// ============================================
const SUPABASE_CONFIG = {
  url: "https://dmnvrorzgteksqcgvbsv.supabase.co",
  publishableKey: "sb_publishable_Pm7Wl4gm9F2HEwVyFUZdMg_yu2vKrEp",
  // SECRET KEY tidak boleh dipakai di frontend. Hanya untuk server/edge function.
  jwksUrl: "https://dmnvrorzgteksqcgvbsv.supabase.co/auth/v1/.well-known/jwks.json",
};

// Inisialisasi client Supabase
const sb = window.supabase.createClient(SUPABASE_CONFIG.url, SUPABASE_CONFIG.publishableKey);

// ===== KONFIGURASI ADMIN =====
const ADMIN_PASSWORD = "admin123"; // GANTI password admin kamu di sini

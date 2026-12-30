/* ============================================
   CONFIG.JS - Zyan Studio Portfolio
   Jangan share file ini sembarangan
   ============================================ */

window.APP_CONFIG = {
  // --- Supabase ---
  SUPABASE_URL: "https://dmnvrorzgteksqcgvbsv.supabase.co",
  SUPABASE_PUBLISHABLE_KEY: "sb_publishable_Pm7Wl4gm9F2HEwVyFUZdMg_yu2vKrEp",
  SUPABASE_JWKS_URL: "https://dmnvrorzgteksqcgvbsv.supabase.co/auth/v1/.well-known/jwks.json",

  // ⚠️ JANGAN taruh SUPABASE_SECRET_KEY di sini (client-side)
  // Secret key = sb_secret_...  -> hanya untuk server / edge function

  // --- Site defaults (fallback jika DB kosong) ---
  SITE: {
    name: "Zyan Studio",
    tagline: "Digital Creative • Tech Services • Top Up",
    description: "Portfolio, platform, dan toko digital saya. Token AI, VPS, hosting, domain, top up game, dan banyak lagi.",
    avatar: "",
    whatsapp: "6285166509026",
    telegram: "Faanzy18",
    email: "hello@zyanstudio.com"
  },

  // --- Data default (auto-seed kalau DB kosong) ---
  DEFAULT_PLATFORMS: [
    { name: "WhatsApp", url: "https://wa.me/6285166509026", icon: "fa-brands fa-whatsapp", description: "Chat langsung via WhatsApp", category: "social", order_index: 1 },
    { name: "Telegram", url: "https://t.me/Faanzy18", icon: "fa-brands fa-telegram", description: "Hubungi saya di Telegram", category: "social", order_index: 2 },
    { name: "GitHub", url: "https://github.com/faanzylosttt", icon: "fa-brands fa-github", description: "Project open source & portfolio kode", category: "dev", order_index: 3 },
    { name: "Threads", url: "https://www.threads.com/@pt.clontong", icon: "fa-brands fa-threads", description: "Update & konten harian", category: "social", order_index: 4 },
    { name: "Facebook", url: "https://www.facebook.com/share/1FXFAwYdR3/", icon: "fa-brands fa-facebook", description: "Halaman resmi Zyan Studio", category: "social", order_index: 5 },
    { name: "TikTok", url: "https://tiktok.com/@zyanox.studio", icon: "fa-brands fa-tiktok", description: "Konten video & tutorial", category: "social", order_index: 6 },
    { name: "Instagram", url: "https://www.instagram.com/zyanox.studio", icon: "fa-brands fa-instagram", description: "Galeri & behind the scene", category: "social", order_index: 7 },
    { name: "YouTube", url: "https://youtube.com/@zyan.studio", icon: "fa-brands fa-youtube", description: "Tutorial & review produk", category: "social", order_index: 8 }
  ],

  DEFAULT_WEBSITES: [
    { name: "Zyan TopUp", url: "https://zyantopup.fireflazz.com", icon: "fa-solid fa-gamepad", description: "Top up game, voucher, & pulsa termurah", category: "topup", order_index: 1 },
    { name: "Zyan Digital Store", url: "#", icon: "fa-solid fa-store", description: "Token AI, VPS, hosting, domain, dan layanan digital lainnya", category: "shop", order_index: 2 }
  ],

  DEFAULT_PRODUCTS: [
    { name: "Token AI (ChatGPT/Claude/Gemini)", description: "Token AI premium untuk kebutuhan coding, riset, dan content creation.", price: 25000, image_url: "", category: "AI", stock: 999, featured: true, order_index: 1 },
    { name: "VPS High Performance", description: "VPS NVMe RAM 4GB, 2 vCPU, 60GB SSD. Cocok untuk bot & web.", price: 85000, image_url: "", category: "Server", stock: 50, featured: true, order_index: 2 },
    { name: "Hosting Unlimited", description: "Hosting unlimited bandwidth, 5GB storage, gratis SSL & domain.", price: 35000, image_url: "", category: "Hosting", stock: 100, featured: false, order_index: 3 },
    { name: "Domain .com / .my.id / .xyz", description: "Domain murah dengan full DNS management.", price: 15000, image_url: "", category: "Domain", stock: 999, featured: false, order_index: 4 }
  ]
};
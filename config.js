// ============================================================
// config.js — Zyanox Studio
// Semua emoji dihapus, icon pakai kode teks (WA, TG, GH, dll)
// ============================================================
window.CONFIG = {
  SUPABASE_URL: 'https://dmnvrorzgteksqcgvbsv.supabase.co',
  SUPABASE_PUBLISHABLE_KEY: 'sb_publishable_9lXeeQK5J-soRNstsO03VQ_4lyd8N27',
  SUPABASE_SECRET_KEY: 'sb_secret_1kPk24C5ZW3CWSQjpUliXQ_nkpDmMUP',

  BUATQRIS: {
    BASE: 'https://api.buatqris.site',
    API_KEY: 'sk_live_f096ec91d8165531a810381429f1a30c37d89f71ac8d6e6b051cacda9889666b',
    USER: 'user_6b3768782f9ed7.74023240',
  },

  ADMIN_PASSWORD: 'admin123', // GANTI INI

  BRAND: {
    name: 'Zyanox Studio',
    logoText: 'ZY',
    tagline: 'Digital Studio - Top Up - AI - VPS - Hosting',
    whatsapp: '6285166509026',
    email: 'hello@zyanox.studio',
  },

  SEED_LINKS: [
    { name: 'WhatsApp',  url: 'https://wa.me/6285166509026',       icon: 'WA', description: 'Chat langsung via WhatsApp',    category: 'contact', order_index: 1 },
    { name: 'Telegram',  url: 'https://t.me/Faanzy18',             icon: 'TG', description: 'Hubungi via Telegram',           category: 'contact', order_index: 2 },
    { name: 'GitHub',    url: 'https://github.com/faanzylosttt',    icon: 'GH', description: 'Repositori kode saya',           category: 'social',  order_index: 3 },
    { name: 'Threads',   url: 'https://www.threads.com/@pt.clontong', icon: 'TH', description: 'Update di Threads',            category: 'social',  order_index: 4 },
    { name: 'Facebook',  url: 'https://www.facebook.com/share/1FXFAwYdR3/', icon: 'FB', description: 'Profil Facebook',        category: 'social',  order_index: 5 },
    { name: 'TikTok',    url: 'https://tiktok.com/@zyanox.studio', icon: 'TT', description: 'Konten TikTok',                  category: 'social',  order_index: 6 },
    { name: 'Instagram', url: 'https://www.instagram.com/zyanox.studio', icon: 'IG', description: 'Instagram kami',           category: 'social',  order_index: 7 },
    { name: 'YouTube',   url: 'https://youtube.com/@zyan.studio',  icon: 'YT', description: 'Channel YouTube',                category: 'social',  order_index: 8 },
    { name: 'ZyanTopup', url: 'https://zyantopup.fireflazz.com',   icon: 'ST', description: 'Top up game & voucher',          category: 'shop',    order_index: 9 },
  ],

  SEED_PRODUCTS: [
    { name: 'Token AI', description: 'Token untuk layanan AI premium (ChatGPT, Claude, dll)', price: 25000,  category: 'ai',      image_url: '', link: 'https://zyantopup.fireflazz.com', stock: 999, featured: true  },
    { name: 'VPS',      description: 'Virtual Private Server performa tinggi',                  price: 50000,  category: 'hosting', image_url: '', link: 'https://zyantopup.fireflazz.com', stock: 50,  featured: true  },
    { name: 'Hosting',  description: 'Web hosting cepat dan aman',                              price: 30000,  category: 'hosting', image_url: '', link: 'https://zyantopup.fireflazz.com', stock: 100, featured: true  },
    { name: 'Domain',   description: 'Registrasi domain .com, .id, .net, dll',                  price: 150000, category: 'domain',  image_url: '', link: 'https://zyantopup.fireflazz.com', stock: 100, featured: false },
  ],

  SEED_ANNOUNCEMENTS: [
    { title: 'Selamat datang di Zyanox Studio', body: 'Website baru kami sudah live. Terima kasih atas dukungan kalian semua.', pinned: true },
  ],

  SEED_BANNERS: [
    { title: 'Top Up Game & Voucher', subtitle: 'Proses cepat, harga bersaing', image_url: '', link: 'https://zyantopup.fireflazz.com' },
  ],

  DEFAULT_SETTINGS: {
    title: 'Zyanox Studio - Portfolio dan Platform',
    tagline: 'Digital Studio - Top Up - AI - VPS - Hosting',
    bio: 'Studio digital yang menyediakan layanan top up game, token AI, VPS, hosting, domain, dan produk digital lainnya.',
    avatar_url: '',
    qris_image_url: '',
    qris_string: '',
    primary_color: '#ff6b35',
    telegram: { bot_token: '', chat_id: '', enabled: false },
  },
};

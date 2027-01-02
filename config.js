/* ZYAN STUDIO - CONFIG v2 */
window.CONFIG = {
  supabase: {
    url:        'https://dmnvrorzgteksqcgvbsv.supabase.co',
    anonKey:    'sb_publishable_Pm7Wl4gm9F2HEwVyFUZdMg_yu2vKrEp',
    serviceKey: 'sb_secret_fVLNpLyHEGAb13juUaON8Q_vTIjLaU9'
  },
  buatqris: {
    baseUrl: 'https://api.buatqris.site',
    apiKey:  'sk_live_f096ec91d8165531a810381429f1a30c37d89f71ac8d6e6b051cacda9889666b',
    userId:  'user_6b3768782f9ed7.74023240'
  },
  admin: { password: 'zyan-admin-2025' },
  site: {
    name:     'Zyan Studio',
    tagline:  'Portfolio, Digital Products, TopUp',
    email:    'hello@zyan.studio',
    whatsapp: '6285166509026',
    topupUrl: 'https://zyantopup.fireflazz.com',
    telegramBotUsername: 'Faanzy18'   // <- username bot tanpa @ (untuk link subscribe)
  },
  telegram: { botToken: '', chatId: '' },
  storage: { bucket: 'images' },
  theme: { default: 'auto' },
  flags: {
    donations: true, products: true, topup: true, telegram: true,
    newsletter: true, analytics: true, testimonials: true,
    search: true, animations: true, lazyLoad: true,
    announcements: true, banners: true, telegramSubscribe: true, imageUpload: true
  },
  defaults: {
    links: [
      { title:'WhatsApp',  description:'Chat langsung dengan Zyan',    url:'https://wa.me/6285166509026',          icon:'WA', category:'Kontak',    order_index:1 },
      { title:'Telegram',  description:'@Faanzy18 - chat dan channel', url:'https://t.me/Faanzy18',                icon:'TG', category:'Kontak',    order_index:2 },
      { title:'GitHub',    description:'faanzylosttt - repositori',    url:'https://github.com/faanzylosttt',      icon:'GH', category:'Developer', order_index:3 },
      { title:'Threads',   description:'@pt.clontong - catatan harian',url:'https://www.threads.com/@pt.clontong', icon:'TH', category:'Sosial',    order_index:4 },
      { title:'Facebook',  description:'Halaman Facebook Zyan',        url:'https://www.facebook.com/share/1FXFAwYdR3/', icon:'FB', category:'Sosial', order_index:5 },
      { title:'TikTok',    description:'@zyanox.studio - konten video',url:'https://tiktok.com/@zyanox.studio',    icon:'TT', category:'Sosial',    order_index:6 },
      { title:'Instagram', description:'@zyanox.studio - galeri',      url:'https://www.instagram.com/zyanox.studio', icon:'IG', category:'Sosial', order_index:7 },
      { title:'YouTube',   description:'@zyan.studio - tutorial',      url:'https://youtube.com/@zyan.studio',     icon:'YT', category:'Sosial',    order_index:8 },
      { title:'ZyanTopUp', description:'Top up game dan voucher murah', url:'https://zyantopup.fireflazz.com',      icon:'ZT', category:'Layanan',   order_index:9 }
    ],
    products: [
      { name:'Token AI 100K',      description:'Token untuk ChatGPT, Claude, Gemini.',       price:15000,  category:'AI Token', icon:'AI', stock:999, link:'' },
      { name:'Token AI 500K',      description:'Paket hemat token AI.',                      price:65000,  category:'AI Token', icon:'AI', stock:999, link:'' },
      { name:'VPS 1 vCPU / 1GB',   description:'VPS Linux murah untuk bot dan panel.',       price:25000,  category:'VPS',      icon:'VP', stock:20,  link:'' },
      { name:'VPS 2 vCPU / 2GB',   description:'VPS performa tinggi untuk project serius.',  price:45000,  category:'VPS',      icon:'VP', stock:15,  link:'' },
      { name:'Hosting cPanel 1GB', description:'Shared hosting dengan cPanel.',              price:20000,  category:'Hosting',  icon:'HS', stock:30,  link:'' },
      { name:'Domain .com',        description:'Registrasi domain .com 1 tahun.',            price:150000, category:'Domain',   icon:'DM', stock:100, link:'' },
      { name:'Domain .my.id',      description:'Domain lokal hemat 1 tahun.',                price:15000,  category:'Domain',   icon:'DM', stock:100, link:'' }
    ]
  }
};

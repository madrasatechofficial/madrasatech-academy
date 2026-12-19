/* =========================================================
   KONFIGURASI MADRASATECH ACADEMY (VERSI VERCEL)
   Hanya 2 isian. Keduanya BUKAN rahasia, aman ada di GitHub.
   ========================================================= */
window.MT_CONFIG = {
  // 1. URL Web App Apps Script (yang berakhiran /exec).
  //    Lihat di editor Apps Script: Deploy > Manage deployments > Web app > URL
  API_URL: 'https://script.google.com/macros/s/AKfycbyeMYh_m09_feLM1pNB2TbfqmFhQSTK7XbfZt4ygtg57VApgY7ovXtV6UYWgitxVz5R/exec',

  // 2. Client ID Google untuk tombol "Masuk dengan Google".
  //    Boleh dikosongkan dulu ('') — tombol Google tidak tampil, login email & PIN tetap jalan.
  GOOGLE_CLIENT_ID: '428651332304-cdvm2lbmvgfh3lr196bobiss9pmpsqn9.apps.googleusercontent.com'
};
if (!/^https:\/\/script\.google\.com\/macros\/s\/.+\/exec$/.test(window.MT_CONFIG.API_URL)) {
  window.MT_CONFIG.API_URL = '';
  console.warn('API_URL di config.js belum diisi dengan benar.');
}

/* =========================================================
   PASANG DI LAYAR HP (PWA) — tambahan 19 Des 2026
   Membuat MadrasaTech Academy bisa "Tambahkan ke layar utama"
   dengan ikon, seperti CoffeeBiz dan SIM-PROKER.
   Hanya jalan di versi web (Vercel/Cloudflare), tidak di Apps Script.
   ========================================================= */
(function () {
  if (location.protocol !== 'https:') return;
  var head = document.head || document.getElementsByTagName('head')[0];
  if (!head) return;
  function tambah(tag, attrs) {
    var el = document.createElement(tag);
    for (var k in attrs) el.setAttribute(k, attrs[k]);
    head.appendChild(el);
  }
  tambah('link', { rel: 'manifest', href: 'manifest.webmanifest' });
  tambah('meta', { name: 'theme-color', content: '#064E3B' });
  tambah('meta', { name: 'mobile-web-app-capable', content: 'yes' });
  tambah('meta', { name: 'apple-mobile-web-app-capable', content: 'yes' });
  tambah('meta', { name: 'apple-mobile-web-app-status-bar-style', content: 'black-translucent' });
  tambah('meta', { name: 'apple-mobile-web-app-title', content: 'MTA Academy' });
  tambah('link', { rel: 'apple-touch-icon', href: 'logo_icon_1024.png' });
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('sw.js').catch(function () {});
    });
  }
})();

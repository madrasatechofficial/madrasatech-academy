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

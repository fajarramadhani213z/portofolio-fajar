/* Terapkan pilihan tersimpan sebelum CSS tampil agar tema tidak berkedip. */
(() => {
  let theme = 'bumi';
  try {
    const saved = localStorage.getItem('fajar-space-theme');
    if (['bumi', 'saturnus', 'galaksi'].includes(saved)) theme = saved;
  } catch { /* Situs tetap bekerja saat penyimpanan diblokir. */ }
  document.documentElement.dataset.spaceTheme = theme;
})();

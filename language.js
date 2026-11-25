/* Bilingual Indonesian-English interface. Default language: Indonesian. */
(() => {
  'use strict';
  const translations = {
  "Lewati navigasi": "Skip navigation",
  "Buka menu": "Open menu",
  "Tutup menu": "Close menu",
  "Menu": "Menu",
  "Tentang": "About",
  "Pendidikan": "Education",
  "Keahlian": "Skills",
  "Proyek": "Projects",
  "Hubungi saya": "Contact me",
  "PILIH SEMESTAMU": "CHOOSE YOUR UNIVERSE",
  "Bumi": "Earth",
  "Saturnus": "Saturn",
  "Galaksi": "Galaxy",
  "Jelajahi proyek": "Explore projects",
  "Tentang saya": "About me",
  "Menjelajah ide.": "Exploring ideas.",
  "Membangun lewat kode.": "Building through code.",
  "Portofolio pelajar yang terus belajar, mencoba,": "A student portfolio focused on learning, experimenting,",
  "dan mengembangkan kemampuan.": "and developing new skills.",
  "SCROLL TO EXPLORE ↓": "SCROLL TO EXPLORE ↓",
  "01 / TENTANG SAYA": "01 / ABOUT ME",
  "Kenali orang": "Meet the person",
  "di balik": "behind the",
  "kode.": "code.",
  "Bagi saya, belajar pemrograman adalah proses memahami masalah, mencoba solusi, dan memperbaikinya satu langkah demi satu langkah.": "For me, learning to program means understanding problems, trying solutions, and improving them one step at a time.",
  "KELAS": "CLASS",
  "NOMOR ABSEN": "ROLL NUMBER",
  "ASAL SEKOLAH": "PREVIOUS SCHOOL",
  "SEKOLAH SAAT INI": "CURRENT SCHOOL",
  "02 / JEJAK PENDIDIKAN": "02 / EDUCATION JOURNEY",
  "Setiap langkah,": "Every step,",
  "awal yang baru.": "a new beginning.",
  "Perjalanan belajar saya dari sekolah dasar": "My learning journey from elementary school",
  "hingga pendidikan kejuruan.": "to vocational education.",
  "SEKOLAH DASAR": "ELEMENTARY SCHOOL",
  "SEKOLAH MENENGAH PERTAMA": "JUNIOR HIGH SCHOOL",
  "SEKOLAH MENENGAH KEJURUAN": "VOCATIONAL HIGH SCHOOL",
  "SAAT INI": "CURRENT",
  "03 / KEMAMPUAN": "03 / SKILLS",
  "Bekal untuk": "Tools to",
  "membangun ide.": "build ideas.",
  "Bahasa dan teknologi yang saya pelajari.": "Languages and technologies I am learning.",
  "Tingkat kemampuan": "Skill level",
  "04 / PROYEK": "04 / PROJECTS",
  "Ruang untuk": "A space for",
  "karya saya.": "my work.",
  "Semua proyek": "All projects",
  "05 / KONTAK": "05 / CONTACT",
  "Mari bertukar": "Let’s exchange",
  "ide.": "ideas.",
  "Punya ide proyek atau ingin berbagi pengalaman belajar?": "Have a project idea or want to share learning experiences?",
  "TERHUBUNG DI": "FIND ME ON",
  "Kembali ke atas": "Back to top",
  "Kembali ke beranda": "Back to home",
  "Tempat ide, latihan, dan karya bertemu.": "Where ideas, practice, and creativity come together.",
  "Koleksi proyek": "Project collection",
  "MENUNGGU KARYA": "AWAITING PROJECT",
  "Dokumentasi proyek akan ditambahkan.": "Project documentation will be added.",
  "Dokumentasi karya akan ditampilkan di sini.": "Your work will be displayed here.",
  "Dokumentasi proyek": "PROJECT DOCUMENTATION",
  "GAMBAR BELUM TERSEDIA": "IMAGE UNAVAILABLE",
  "Lihat detail": "View details",
  "Buka proyek": "Open project",
  "Tutup": "Close",
  "Detail": "Details",
  "PROYEK": "PROJECT",
  "Email belum ditambahkan.": "Email has not been added yet.",
  "Media sosial belum ditambahkan.": "Social media links have not been added yet.",
  "PILIH TEMA ANGKASA": "CHOOSE A SPACE THEME",
  "Pengaturan suasana": "Appearance settings",
  "Foto profil Fajar Ramadhani": "Fajar Ramadhani profile photo",
  "I am Fajar, a student in class X RPL 3 at SMK KRIAN 1. I am currently learning web development and programming while building my skills through practice and projects.": "I am Fajar, a student in class X RPL 3 at SMK KRIAN 1. I am currently learning web development and programming while building my skills through practice and projects.",
  "Saya Fajar, siswa X RPL 3 di SMK KRIAN 1. Saya sedang mempelajari pengembangan website dan pemrograman, sambil membangun kemampuan lewat latihan dan proyek.": "I am Fajar, a student in class X RPL 3 at SMK KRIAN 1. I am learning web development and programming while developing my skills through practice and projects.",
  "Logo Desain.": "Logo Design.",
  "Belum ada dokumentasi proyek yang ditambahkan.": "No project documentation has been added yet."
};
  const storageKey = 'fajar-portfolio-language';
  let language = 'id';
  try { language = localStorage.getItem(storageKey) === 'en' ? 'en' : 'id'; } catch {}
  const original = new WeakMap();
  function translate(root = document) {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    let node;
    while ((node = walker.nextNode())) {
      const value = node.nodeValue;
      const trimmed = value.trim();
      if (!trimmed) continue;
      if (!original.has(node)) original.set(node, value);
      const source = original.get(node);
      const clean = source.trim();
      const translated = language === 'en' ? translations[clean] : null;
      if (language === 'en' && translated) node.nodeValue = source.replace(clean, translated);
      else if (language === 'id') node.nodeValue = source;
    }
    document.documentElement.lang = language;
    document.querySelectorAll('[data-language-toggle]').forEach(button => {
      button.textContent = language === 'id' ? 'EN' : 'ID';
      button.setAttribute('aria-label', language === 'id' ? 'Switch to English' : 'Ganti ke Bahasa Indonesia');
      button.setAttribute('title', language === 'id' ? 'Switch to English' : 'Ganti ke Bahasa Indonesia');
    });
  }
  function setLanguage(next) {
    language = next === 'en' ? 'en' : 'id';
    try { localStorage.setItem(storageKey, language); } catch {}
    translate();
  }
  document.addEventListener('click', event => {
    const button = event.target.closest('[data-language-toggle]');
    if (button) setLanguage(language === 'id' ? 'en' : 'id');
  });
  const start = () => {
    translate();
    const observer = new MutationObserver(records => records.forEach(record => {
      record.addedNodes.forEach(node => { if (node.nodeType === Node.ELEMENT_NODE) translate(node); });
    }));
    observer.observe(document.body, { childList: true, subtree: true });
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();

# Portofolio Fajar Ramadhani

Ekstrak ZIP lalu buka index.html. Untuk hosting, unggah seluruh isi folder Fajar-Portofolio-main. Tidak perlu npm atau build.

## Mengganti proyek

Buka config.js lalu edit bagian projects. Setiap nomor adalah satu kartu:

```js
"1": {
  "title": "Nama proyek kamu",
  "description": "Penjelasan proyek kamu.",
  "image": "https://website.com/foto-proyek.jpg",
  "tech": "HTML, CSS, JavaScript",
  "url": "https://website-proyek.com"
}
```

- title: judul kartu dan detail.
- description: deskripsi kartu dan detail.
- image: URL langsung gambar yang dapat diakses publik, bukan halaman berbagi. Bisa JPG, PNG, WebP, atau format gambar yang didukung browser. Kosongkan bila belum ada foto.
- tech: teknologi, opsional.
- url: tautan menuju proyek, opsional; berbeda dari URL foto.

Foto pertama tetap memakai URL relatif Asset/project1.png agar foto asli tetap tersedia. Ganti nilai image dengan URL https:// milikmu. Tidak perlu mengunggah foto baru ke folder Asset jika memakai URL online.

Salin satu blok lalu ubah nomornya menjadi 4, 5, dan seterusnya untuk menambah kartu. Pisahkan antarblok dengan koma. Hapus satu blok untuk menghapus proyek. Beranda menampilkan tiga proyek pertama menurut nomor, halaman Proyek menampilkan semua. Perubahan judul, deskripsi, dan gambar berlaku pada kedua halaman dan dialog detail.

Gambar tampil utuh tanpa crop. Tinggi bingkai otomatis mengikuti rasio gambar; kartu dengan gambar potret akan lebih tinggi. Gambar kosong atau gagal dimuat menampilkan pengganti tanpa menghilangkan judul/deskripsi.

## Profil dan desain

Profil, fotoprofil (URL foto), pendidikan, kemampuan, email, github, dan instagram juga diatur di config.js. Simpan perubahan dan muat ulang browser. Jika situs online masih menampilkan versi lama, unggah config.js terbaru dan segarkan cache browser.

Pilihan tema Bumi, Saturnus, Galaksi, animasi, menu ponsel, serta dialog detail tetap tersedia. Halaman dan tautan Prestasi sudah dihapus. Saat memperbarui repository lama, hapus juga prestasi.html di repository.

Folder assets berisi ilustrasi angkasa dan font Space Grotesk dengan lisensi di assets/fonts/LICENSE.txt. Semua aset desain harus ikut diunggah. File preview*.png adalah pratinjau lama sebelum revisi ini.

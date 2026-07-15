ASET YANG DIPERLUKAN (letakkan di folder assets/ sesuai struktur di bawah)

assets/images/profile.jpg      -> foto utama di Hero
assets/images/cover.jpg        -> cover album di music player
assets/images/gallery1.jpg ... gallery6.jpg  -> foto untuk galeri (opsional, saat ini
                                    memakai placeholder gradient warna-warni)
assets/music/blue-yung-kai.mp3 -> file musik latar

Untuk memakai foto asli di galeri: tambahkan properti background-image inline atau
ganti class .ph1–.ph6 di style.css dengan:
  background-image:url('assets/images/gallery1.jpg');
  background-size:cover;

Teks surat (letterMessage) di script.js dan copy timeline di index.html adalah
placeholder — silakan disunting sesuai cerita kalian.

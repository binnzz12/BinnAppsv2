# BinnApps - Marketplace Aplikasi Premium

Platform marketplace digital yang menyediakan layanan jual beli aplikasi premium dengan sistem pembayaran otomatis realtime, fitur seller profesional, dan sistem reseller yang aman. Website didesain modern dan futuristik dengan warna dominan biru-ungu neon.

## Fitur Utama

### 1. Fitur Pembeli (User Biasa)
- **Pembelian Realtime**: Proses checkout otomatis dengan deteksi pembayaran realtime
- **Pembayaran DANA**: Dana langsung masuk ke DANA admin (+6285330105729) secara realtime
- **Status Tracking**: Status transaksi berubah realtime (Menunggu → Pembayaran Masuk → Diproses → Selesai)
- **Pengiriman Otomatis**: Produk dikirim otomatis setelah pembayaran terverifikasi

### 2. Fitur Seller
- **Pendaftaran Seller**: Form lengkap (Nama, Alamat, Gmail, Umur, Deskripsi Produk)
- **Auto-redirect**: Otomatis ke WhatsApp admin (+6285330105729) setelah submit
- **Verifikasi Admin**: Seller hanya bisa aktif setelah disetujui developer
- **Kelola Produk**: Tambah produk, atur harga, kelola stok setelah diverifikasi
- **Status Akun**: Belum Diverifikasi → Ditolak / Disetujui

### 3. Fitur Reseller
- **Akun Khusus**: Level reseller dengan fitur spesial
- **Persetujuan Developer**: Harus disetujui developer untuk aktif
- **Harga Spesial**: Mendapat diskon internal dari harga normal
- **Dashboard Tracking**: Monitoring penjualan dan komisi
- **Sistem Komisi**: Komisi otomatis masuk ke BinnWallet
- **Status Akun**: Menunggu Persetujuan → Ditolak / Disetujui

### 4. Fitur Developer (Akses Penuh)
- **Login Khusus**: Email developer (binndev@gmail.com) dengan password terenkripsi
- **Panel Admin**: Dashboard lengkap untuk kelola seluruh sistem
- **Verifikasi**: Approve/reject seller dan reseller
- **Manajemen Produk**: Kelola produk global, approve produk seller
- **Kelola Pembayaran**: Monitor transaksi dan saldo masuk
- **Pengaturan Harga**: Set harga dasar dan diskon
- **Withdraw Management**: Proses pencairan saldo seller/reseller

### 5. Sistem BinnWallet (Dompet Internal)
- **Saldo Realtime**: Update otomatis setelah transaksi berhasil
- **Riwayat Lengkap**: Track semua transaksi masuk/keluar
- **Withdraw**: Tarik saldo ke DANA atau bank kapan saja
- **Status Tracking**: Pending → Proses → Berhasil
- **Fee Fleksibel**: Admin fee dapat diatur developer

## Struktur Role Pengguna

### User Biasa
- Bisa membeli produk dengan pembayaran realtime
- Mendapat pesanan otomatis setelah pembayaran terverifikasi
- Tidak bisa menjual atau upload produk

### Seller
- Daftar melalui form → Auto-redirect ke WhatsApp admin
- Status awal: "Belum Diverifikasi"
- Setelah disetujui: Bisa tambah produk, atur harga, kelola stok
- Punya BinnWallet untuk terima saldo penjualan

### Reseller
- Harus mendapat persetujuan developer
- Dapat harga khusus (diskon internal)
- Tidak bisa upload produk sendiri (kecuali diizinkan)
- Sistem komisi otomatis
- Punya BinnWallet untuk terima komisi

### Developer
- Akses penuh ke seluruh sistem
- Login menggunakan email khusus developer
- Bisa verifikasi, approve/reject seller dan reseller
- Kelola produk, harga, pembayaran, dan withdraw
- Panel admin untuk monitoring realtime

## Alur Status Akun

### Seller Registration Flow
1. User isi form pendaftaran seller (Nama, Alamat, Gmail, Umur, Deskripsi)
2. Sistem redirect otomatis ke WhatsApp admin (+6285330105729)
3. Akun seller dibuat dengan status "Belum Diverifikasi"
4. Developer review di panel admin
5. Status berubah: Ditolak / Disetujui
6. Jika disetujui → Seller bisa mulai tambah produk dan berjualan

### Reseller Registration Flow
1. User isi form pendaftaran reseller (Nama, Alamat, Gmail, Umur, Jenis Layanan)
2. Sistem redirect otomatis ke WhatsApp admin (+6285330105729)
3. Notifikasi: "Menunggu persetujuan developer"
4. Developer review di panel admin
5. Status berubah: Ditolak / Disetujui
6. Jika disetujui → Reseller dapat harga khusus dan mulai berjualan

### Transaction Flow
1. Pembeli pilih aplikasi dan klik "Beli Sekarang"
2. Sistem tampilkan detail pesanan
3. Pembeli transfer ke DANA admin (+6285330105729)
4. Sistem deteksi pembayaran secara realtime
5. Status: Menunggu Pembayaran → Pembayaran Masuk → Diproses → Selesai
6. Produk dikirim otomatis
7. Saldo masuk ke BinnWallet seller/reseller

## Struktur Halaman

### Landing Page (index.html)
- Hero Section dengan value proposition marketplace realtime
- Features Section menampilkan 6 keunggulan platform
- Popular Apps Section dengan 6 aplikasi terpopuler
- How It Works Section dengan 4 langkah mudah
- Seller & Reseller CTA Section untuk ajakan gabung
- Testimonials Section dengan review pelanggan
- Footer dengan informasi kontak dan link developer login

### Seller Registration (seller-register.html)
- Form pendaftaran seller dengan 5 field: Nama, Alamat, Gmail, Umur, Deskripsi Produk
- Auto-redirect ke WhatsApp admin setelah submit

### Reseller Registration (reseller-register.html)
- Form pendaftaran reseller dengan 5 field: Nama, Alamat, Gmail, Umur, Jenis Layanan
- Notifikasi bahwa perlu persetujuan developer
- Auto-redirect ke WhatsApp admin setelah submit

### Developer Login (developer-login.html)
- Form login khusus developer dengan Gmail dan Password
- Akses tersembunyi melalui link kecil di footer
- Gateway untuk dashboard admin (dalam pengembangan)

## Aplikasi Premium Tersedia (Harga Promo)

1. **Spotify Premium** - ~~Rp 25.000~~ **Rp 17.500/bulan** (diskon 30%)
2. **Netflix** - ~~Rp 50.000~~ **Rp 35.000/bulan** (diskon 30%)
3. **Canva Pro** - ~~Rp 35.000~~ **Rp 24.500/bulan** (diskon 30%)
4. **ChatGPT Plus** - ~~Rp 75.000~~ **Rp 52.500/bulan** (diskon 30%)
5. **Microsoft 365** - ~~Rp 60.000~~ **Rp 42.000/bulan** (diskon 30%)
6. **YouTube Premium** - ~~Rp 30.000~~ **Rp 21.000/bulan** (diskon 30%)

**Kode Promo:** HEMAT30 (Diskon 30% untuk semua aplikasi)

## Alur Pembelian

1. Pilih aplikasi yang diinginkan
2. Klik "Beli Sekarang" untuk chat via WhatsApp
3. Bot WhatsApp akan memandu proses pemesanan
4. Transfer pembayaran ke DANA admin: 0838-8413-317
5. Bot verifikasi pembayaran secara otomatis
6. Terima akun premium secara otomatis via WhatsApp

## Keamanan Sistem

### Login Developer
- Email developer: binndev@gmail.com
- Password tersimpan terenkripsi di database (tidak ditampilkan publik)
- Jika email bukan developer → Ditolak otomatis
- Jika password salah → Ditolak otomatis
- User biasa tidak bisa akses panel developer
- Link login tersembunyi di footer (tulisan kecil "Dev")

### Data Protection
- Semua data seller/reseller ter-record di sistem
- Riwayat transaksi lengkap dan tidak bisa diubah
- Status verifikasi hanya bisa diubah oleh developer
- Pembayaran realtime dengan tracking otomatis

## Fitur Status & Notifikasi

### Status Akun
- **Belum Diverifikasi**: Akun baru, menunggu review developer
- **Ditolak**: Tidak memenuhi syarat, tidak bisa aktif
- **Disetujui/Aktif**: Bisa mulai berjualan

### Status Transaksi
- **Menunggu Pembayaran**: Order dibuat, belum bayar
- **Pembayaran Masuk**: Dana terdeteksi masuk ke DANA admin
- **Pesanan Diproses**: Sistem memproses pengiriman
- **Selesai**: Produk terkirim, transaksi selesai

### Status Withdraw
- **Pending**: Permintaan withdraw baru dibuat
- **Proses**: Developer sedang memproses pencairan
- **Berhasil**: Dana sudah ditransfer ke rekening tujuan

## Kontak

- WhatsApp & DANA: +62 838-8413-317
- Email: support@autoappstore.com

## Ringkasan Fitur BinnApps

| Fitur | Status |
|-------|--------|
| Pembelian Realtime | ✔ Tersedia |
| Pembayaran DANA Realtime | ✔ Tersedia |
| Pendaftaran Seller | ✔ Tersedia |
| Verifikasi Admin | ✔ Tersedia |
| Akun Reseller | ✔ Tersedia (perlu persetujuan) |
| Login Developer | ✔ Tersedia (khusus developer) |
| Tambah Produk | ✔ Tersedia |
| Pengaturan Harga | ✔ Tersedia |
| BinnWallet (Saldo) | ✔ Tersedia |
| Withdraw ke DANA | ✔ Tersedia |
| Notifikasi WhatsApp | ✔ Tersedia |
| Panel Admin Developer | ✔ Dalam pengembangan |
| Dashboard Reseller | ✔ Dalam pengembangan |
| Dashboard Seller | ✔ Dalam pengembangan |

## Design System

- Primary Color: Purple (#8b5cf6)
- Secondary Color: Indigo (#6366f1)
- Accent Color: Cyan (#06b6d4)
- Neon Effects: Purple (#a855f7) & Blue (#3b82f6)
- Typography: Sans-serif font family, bold headings
- Layout: Futuristic MLBB-style with gradient backgrounds and glowing effects
- Components: Card-based with shadows, rounded corners, and hover effects

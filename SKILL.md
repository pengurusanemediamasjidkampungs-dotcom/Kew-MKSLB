---
name: mkslb-finance-monitor
description: Manual Operasi dan Teknikal Portal Kewangan Masjid Kampung Sungai Lang Baru (MKSLB)
---

# MKSLB Finance Monitor - Dokumentasi Sistem

Dokumentasi ini menyediakan panduan lengkap mengenai ciri-ciri, integrasi teknikal, dan pengurusan data bagi Portal Kewangan MKSLB.

## 1. Ciri-Ciri Utama Sistem

### A. Pengurusan Projek (Tabung Khusus)
- **Paparan Pecahan Tabung:** Menunjukkan kemajuan kutipan bagi setiap projek (cth: Wakaf Karpet, Baikpulih Lif).
- **Indikator Status:** Setiap projek mempunyai label status (Active, Urgent, Maintenance) dengan indikator warna hampa (glowing).
- **Penambahan Projek Baru:** Admin boleh menambah projek melalui borang dinamik yang menetapkan sasaran, dana awal, dan tema warna.

### B. Sistem Autentikasi Kariah
- **Log Masuk Selamat:** Menggunakan ID Ahli Kariah (KSLBXXXXX) dan No. Kad Pengenalan (12 Digit) sebagai kata laluan.
- **Tahap Capaian:** Membezakan antara 'Admin' (boleh tambah projek) dan 'User' biasa.
- **Pengurusan Sesi:** Data sesi disimpan secara lokal menggunakan `localStorage` untuk kemudahan akses berulang.

### C. Infaq 365 (Inisiatif Istiqomah)
- **Pelan Daily (RM1/Hari):** Langganan automatik RM30 sebulan.
- **Pelan Yearly (RM365/Tahun):** Bayaran sekaligus untuk setahun (Pelan Barakah).
- **Integrasi Transaksi:** Setiap langganan akan direkodkan secara real-time ke dalam sejarah transaksi.

### D. Visualisasi & Analitikal
- **Dashboard:** Ringkasan baki semasa (ToyyibPay, Bank, Tabung-tabung).
- **Analitik Penuh:** Paparan carta garis (line chart) dan carta bar (bar chart) untuk trend kutipan mingguan.
- **Sejarah Transaksi:** View khas untuk menyemak semua rekod dana masuk dengan penapisan (search) dan filter mengikut kategori.

---

## 2. Spesifikasi Teknikal

### Stack Teknologi
- **Frontend:** React 18+ dengan Vite.
- **Styling:** Tailwind CSS (Custom Themes).
- **Animasi:** Motion (Framer Motion).
- **Ikon:** Lucide React.
- **Backend:** Node.js (Express) untuk API simpanan data dan login.

### Struktur Data (users.json)
Data pengguna disimpan dalam `/users.json`. Format:
```json
[
  {
    "id": "KSLB10001",
    "ic": "900101105555",
    "name": "NAMA_PENUH",
    "role": "admin"
  }
]
```

### Endpoint API (server.ts)
1. `POST /api/login`: Memeriksa kredensial ID dan IC.
2. `POST /api/projects`: Merekodkan projek baru ke dalam fail JSON simulasi dengan format nama `projek[ID]-[TARIKH].json`.

---

## 3. Sistem Tema (Customization)

Pengguna boleh menukar suasana portal melalui pilihan tema:
- **Green Dark (Default):** Suasana klasik masjid.
- **Beige Coffee:** Estetik minimalis dan premium.
- **Light White:** Paparan bersih dan moden.
- **Premium Dark:** Fokus tinggi dengan kontras emas.
- **Chocolate Brown:** Suasana hangat dan tradisional.
- **Yellow Bright:** Ceria dan bertenaga.

---

## 4. Panduan Penyelenggaraan

1. **Menambah Ahli Baru:** Kemaskini fail `users.json` dengan ID dan IC ahli yang sah.
2. **Kutipan Manual:** Untuk kemaskini baki Bank atau Tabung Fizikal, gunakan fungsi "Update Manual" di dashboard (Akses Terhad).
3. **Hubungi Pentadbir:**
   - WhatsApp: [Direct Link](https://wa.me/+601160823279)
   - Emel: masjid.kslb@gmail.com

---
*Dokumen ini dijana secara automatik untuk rujukan Jawatankuasa Kewangan MKSLB.*

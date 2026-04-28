# MKSLB Finance Monitor (100% Lokal)

Aplikasi ini telah diubah suai untuk berjalan sepenuhnya secara lokal tanpa memerlukan sambungan internet atau API Key luar (AI dibuang).

## Struktur Projek Lokal
- **Data Projek**: Disimpan dalam folder data/projects/ sebagai fail .json.
- **Data Ahli**: Disimpan dalam users.json.

## Cara Menjalankan Aplikasi
1. Pasang dependensi (kali pertama sahaja):
   `powershell
   npm install
   `
2. Jalankan server lokal:
   `powershell
   npm run dev
   `
3. Buka pelayar web ke: http://localhost:3000

## Ciri-ciri Utama
- **Dashboard Kewangan**: Paparan visual kutipan dan perbelanjaan.
- **Pengurusan Projek**: Simpan maklumat projek terus ke disk lokal.
- **Sistem Log Masuk**: Menggunakan pengesahan ID Kariah & No. IC secara offline.
- **Privasi Penuh**: Tiada data dihantar ke server luar.

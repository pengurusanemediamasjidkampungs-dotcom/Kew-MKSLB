@echo off
title MKSLB Finance Monitor - Server PWA
cd /d "%~dp0"

echo -------------------------------------------------------
echo      MKSLB FINANCE MONITOR - MOD PWA (OFFLINE)
echo -------------------------------------------------------
echo.
echo Memulakan server tempatan untuk mengaktifkan ciri PWA...
echo.

:: Menjalankan server ringan menggunakan npx (Node.js)
:: -p 8080 : Port
:: -c-1    : Tutup caching server supaya perubahan fail nampak terus
start /b npx http-server -p 8080 -c-1

echo Menunggu server sedia...
timeout /t 3 >nul

echo Membuka aplikasi di pelayar...
start http://localhost:8080

echo.
echo -------------------------------------------------------
echo SISTEM KINI BERJALAN DALAM MOD PWA
echo -------------------------------------------------------
echo.
echo * Anda boleh "Install" aplikasi melalui ikon di palang alamat.
echo * Selepas install, aplikasi boleh dibuka terus dari Desktop/Telefon.
echo * Jangan tutup tetingkap hitam ini semasa menggunakan aplikasi.
echo.
echo Tekan sebarang kekunci untuk tutup server...
pause >nul
taskkill /f /im node.exe >nul 2>&1
exit

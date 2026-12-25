---
title: Template Excel Rekap Keuangan Kos Gratis (Siap Pakai + Rumus Otomatis)
description: Download template Excel rekap kos gratis dengan rumus otomatis untuk pembukuan kos bulanan, status tagihan, pemasukan, pengeluaran, dan laba 1–40 kamar.
slug: template-excel-rekap-kos
date: 2026-12-25
category: Template & Pembukuan
keywords: template excel rekap kos, aplikasi pembukuan kos excel, cara rekap kos bulanan
---

Template Excel rekap kos membantu pemilik atau pengelola kos mencatat penghuni, tagihan, pemasukan, dan pengeluaran dalam satu file yang mudah ditinjau. Untuk kos berukuran 1–40 kamar, format yang rapi bisa mempersingkat tutup buku bulanan sekaligus meminimalkan kesalahan pencatatan. Gunakan template ini sebagai pembukuan awal, lalu evaluasi apakah spreadsheet masih cukup seiring bertambahnya penghuni dan kebutuhan operasional.

> **Unduh template:** [Template Excel Rekap Keuangan Kos Gratis](../../assets/downloads/template-rekap-kos-kosly.xlsx)

## Isi Template Excel Rekap Kos

Template ini menggunakan empat sheet agar data tidak bercampur dan laporan bulanan tetap mudah diperiksa.

| Sheet | Fungsi utama |
| --- | --- |
| Ringkasan | Menampilkan total kamar, penghuni aktif, tagihan, pemasukan, pengeluaran, dan laba periode. |
| Kamar_Penghuni | Mencatat nomor kamar, tarif, nama penghuni, status hunian, dan tanggal mulai sewa. |
| Tagihan_Pemasukan | Mencatat tagihan per kamar/bulan, pembayaran, tanggal bayar, dan status pembayaran. |
| Pengeluaran_Laba | Mencatat biaya operasional serta menghitung laba setelah pemasukan dikurangi pengeluaran. |

## Rumus Excel yang Siap Pakai

Sesuaikan nama sheet dan rentang sel dengan template yang diunduh. Contoh berikut dapat ditempel pada baris data yang sama.

| Fungsi | Contoh rumus | Kegunaan |
| --- | --- | --- |
| INDEX/MATCH | `=INDEX(Kamar_Penghuni!$C:$C,MATCH(A2,Kamar_Penghuni!$A:$A,0))` | Mengambil nama penghuni berdasarkan nomor kamar pada kolom A. |
| SUM | `=SUM(Tagihan_Pemasukan!$D:$D)` | Menjumlahkan pemasukan atau tagihan pada kolom D. |
| SUMIFS | `=SUMIFS(Tagihan_Pemasukan!$D:$D,Tagihan_Pemasukan!$A:$A,A2)` | Menjumlahkan pembayaran untuk periode atau kamar tertentu. |
| COUNTIF | `=COUNTIF(Tagihan_Pemasukan!$F:$F,"Belum Lunas")` | Menghitung jumlah tagihan dengan status tertentu. |
| IF | `=IF(C2<=0,"Belum Lunas",IF(C2<D2,"Sebagian","Lunas"))` | Menentukan status Lunas, Sebagian, atau Belum Lunas dari pembayaran dan tagihan. |

Contoh status di atas membandingkan pembayaran di C2 dengan tagihan di D2. Jika format template memakai kolom berbeda, ubah referensi sel dan jangan menyalin rumus secara utuh tanpa menyesuaikan header.

### Checklist Validasi Rumus Sebelum Tutup Buku

- Pastikan setiap nomor kamar hanya muncul satu kali pada sheet master penghuni, kecuali desain template sengaja menyimpan riwayat okupansi.
- Bandingkan jumlah baris tagihan dengan jumlah kamar terisi pada periode yang sama.
- Periksa format sel sebagai angka, bukan teks, terutama untuk kolom tarif dan pembayaran yang disalin dari aplikasi bank.
- Filter status Belum Lunas dan Sebagian untuk memastikan nominal tunggakan dapat ditelusuri ke penghuni.
- Cocokkan total Ringkasan dengan jumlah baris pada Tagihan_Pemasukan dan Pengeluaran_Laba; selisih kecil dapat berasal dari filter atau baris subtotal.
- Simpan salinan file sebelum mengganti periode agar arsip bulan sebelumnya tidak tertimpa.

## Cara Rekap Kos Bulanan: Langkah demi Langkah

1. **Siapkan periode.** Pilih bulan laporan pada sheet Ringkasan atau kolom periode, lalu pastikan nama bulan dan tahun konsisten di semua sheet.
2. **Perbarui kamar dan penghuni.** Pada sheet Kamar_Penghuni, isi status hunian, tarif sewa, nama penghuni, serta tanggal mulai sewa. Hindari nomor kamar ganda agar rumus pencarian tetap akurat.
3. **Buat tagihan.** Pada Tagihan_Pemasukan, buat satu baris per kamar atau periode tagihan. Masukkan jumlah tagihan, jumlah pembayaran, tanggal bayar, dan metode pembayaran.
4. **Periksa status pembayaran.** Pastikan rumus IF menghasilkan Lunas, Sebagian, atau Belum Lunas. Status Sebagian penting agar tunggakan tidak terlihat lunas.
5. **Catat pengeluaran.** Masukkan biaya perawatan, listrik bersama, kebersihan, dan pengeluaran operasional lain pada Pengeluaran_Laba beserta tanggal dan kategori.
6. **Tutup buku.** Periksa pemasukan masuk, bandingkan dengan tagihan seharusnya, hitung pengeluaran, lalu catat laba pada Ringkasan. Simpan salinan file dengan nama bulan sebelum melakukan perubahan periode berikutnya.
7. **Arsipkan bukti.** Simpan bukti transfer atau kwitansi dalam folder bulanan yang terhubung ke catatan periode. Jangan menaruh bukti sensitif dalam nama file yang mudah dibagikan.

### Kesalahan Umum yang Perlu Dihindari

Kesalahan paling sering pada spreadsheet rekap kos adalah mengubah urutan kolom master setelah rumus dibuat, menempel angka sebagai teks, dan mencatat pembayaran pada baris kamar yang salah. Hindari menggabungkan dua periode dalam satu baris: setiap tagihan periode sebaiknya punya identitas bulan/tahun yang jelas. Jika satu penghuni membayar cicil, catat tiap pembayaran pada baris atau entri terpisah sesuai desain template, lalu pastikan rumus status membaca total pembayaran kumulatif.

Saat menyelesaikan bulan, buat satu daftar pengecekan singkat: kamar terisi, tagihan seharusnya, pembayaran tercatat, tunggakan, pengeluaran bukti ada, dan laba masuk akal. Proses ini lebih penting daripada tampilan spreadsheet yang kompleks. Format sederhana yang diperiksa rutin biasanya lebih aman daripada banyak rumus yang sulit ditelusuri.

## Excel atau Aplikasi Kos: Mana yang Lebih Tepat?

Excel cukup praktis jika jumlah kamar masih mudah dikelola, pembaruan dilakukan oleh satu atau dua orang, dan prosesnya tidak memerlukan kolaborasi dari banyak perangkat.

| Kondisi | Excel dapat cukup | Pertimbangkan aplikasi kos |
| --- | --- | --- |
| Akses | Pembaruan utama dilakukan lewat komputer. | Pemilik atau penjaga perlu mengakses data dari HP atau lokasi berbeda. |
| Kwitansi | Kwitansi dibuat manual atau dari template terpisah. | Kwitansi digital perlu dibuat dan dibagikan konsisten. |
| Pengingat tagihan | Pengingat dibuat manual dari daftar tunggakan. | Pengingat tagihan perlu dijadwalkan dan dikirim teratur. |
| Risiko rumus | Jumlah kamar terbatas dan rumus rutin diperiksa. | Data tumbuh, sheet membengkak, atau perubahan rumus berisiko salah hitung. |

Jika Excel mulai banyak dibuka bersamaan, kolom sering berpindah, rumus rusak, atau bukti pembayaran tersebar, sistem khusus aplikasi pembukuan kos dapat mengurangi pekerjaan rekap manual.

## FAQ Singkat

### Apakah template Excel ini gratis?
Ya. Template dapat dipakai sebagai titik awal pembukuan kos. Periksa rumus dan sesuaikan kolom dengan kebutuhan sebelum dipakai untuk laporan operasional.

### Berapa jumlah kamar yang cocok untuk template ini?
Template dirancang untuk skala kecil hingga menengah, termasuk kos 1–40 kamar. Untuk jumlah lebih besar atau banyak properti, pencatatan terpusat dan kontrol akses menjadi semakin penting.

### Apakah rumus mendukung status Lunas, Sebagian, dan Belum Lunas?
Ya, rumus IF dapat membandingkan nominal tagihan dan pembayaran. Pastikan sel pembayaran tidak bernilai teks dan format mata uang konsisten.

### Kapan sebaiknya pindah dari Excel ke aplikasi kos?
Pindah ketika pembukuan perlu diakses dari beberapa perangkat, pengingat tagihan dan kwitansi perlu terotomasi, atau risiko salah rumus dan duplikasi data mulai mengganggu tutup buku.

## Baca Juga

- [Cara Rekap Keuangan Kos Bulanan Tanpa Buku Catatan](../cara-rekap-kos/index.html)
- [Panduan Lengkap Mengelola Kos 1–40 Kamar](../panduan-mengelola-kos-1-40-kamar/index.html)

Butuh alur yang lebih otomatis tanpa mengelola rumus spreadsheet? **Kosly** menyediakan trial 7 hari gratis untuk mencoba pengelolaan kamar, penghuni, tagihan, dan rekap keuangan. Paket Bulanan Rp79.000 (coret Rp99.000) dan Paket Tahunan Rp750.000 (coret Rp948.000) tersedia untuk 1 properti hingga 40 kamar.

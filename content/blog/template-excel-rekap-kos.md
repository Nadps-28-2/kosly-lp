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

### Troubleshooting Rumus Excel

| Masalah | Kemungkinan penyebab | Cara memeriksa/menangani |
| --- | --- | --- |
| #REF! | Referensi sheet atau kolom dihapus/diubah, rumus menyalin kolom yang sudah dipindahkan, atau rentang tidak valid. | Tekan Ctrl+Z untuk memulihkan perubahan terakhir, pastikan nama sheet dan header masih sama, lalu gunakan pemilih range Excel alih-alih mengetik referensi manual. |
| #N/A | INDEX/MATCH tidak menemukan nilai kunci, nomor kamar ada spasi tersembunyi, atau tipe data berbeda (teks vs angka). | Samakan format nomor kamar, hilangkan spasi, coba TRIM/CLEAN, dan pastikan kunci pencarian ada pada rentang pencarian. |
| #VALUE! | Data teks digunakan dalam operasi angka, argumen rumus tidak sesuai, atau rentang memiliki tipe campuran. | Pastikan tarif/pembayaran berupa angka, ubah angka bertipe teks menjadi numeric, serta cocokkan jumlah baris/argumen rumus. |
| Salah format tanggal | Tanggal terbaca sebagai teks, pemisah/locale berbeda, atau periode ditulis memakai format tidak konsisten. | Gunakan format Date pada sel, konsistenkan tanggal sebagai nilai Excel, dan hindari mengetik periode campuran seperti “Jan/2026” di kolom yang seharusnya tanggal. |

Untuk pemeriksaan cepat, aktifkan **Show Formulas** atau pilih sel bermasalah lalu lihat baris rumus. Jangan menutup error dengan mengosongkan sel sumber karena hasil laporan bisa terlihat benar sementara data mentah hilang.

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

## Kasus Khusus yang Sering Terjadi

### Sewa Tahunan atau Semesteran

Untuk kontrak tahunan atau semesteran, pisahkan nominal kontrak, periode tagihan, dan tanggal jatuh tempo. Tagihan bulanan pada laporan dapat dibuat sebagai alokasi pendapatan atau kewajiban yang jatuh tempo—pilih satu metode dan gunakan konsisten agar tidak double count. Misalnya, pembayaran semesteran Rp3.000.000 pada 1 Januari dapat dicatat sebagai pembayaran awal dan dialokasikan ke enam periode dalam laporan operasional, bukan langsung dianggap pemasukan enam kali.

Sediakan kolom jenis kontrak, tanggal mulai, tanggal akhir, dan nilai kontrak. Untuk Ringkasan bulanan, rumus sebaiknya menghitung penerimaan kas pada periode yang terjadi dan menampilkan status kewajiban terpisah sesuai kebutuhan laporan.

### Biaya Listrik/Token

Catat pembelian token atau pembayaran listrik kamar dalam kategori yang jelas: listrik bersama, token penghuni, atau dibebankan ke penghuni tertentu. Jangan mencampurkan beban pusat dan pemasukan kembali dari penghuni dalam satu baris karena laba akan sulit ditelusuri.

Jika kos memakai pengukuran per kamar, catat meter awal dan akhir, tarif per unit, serta total biaya pada sheet pengeluaran. Jika meteran bersama, tentukan pembagian yang transparan—misalnya proporsional kamar terisi atau tarif tetap—dan catat asumsi pembagian agar dapat diaudit.

### Penghuni Keluar di Tengah Bulan

Buat entri tanggal keluar dan status kamar kosong pada sheet master. Hitung tagihan prorata hanya jika kebijakan kos memang memproses refund atau kewajiban harian. Tulis nominal tagihan normal, jumlah pembagian hari, hari dihitung, jumlah prorata, dan keterangan refund/potongan agar nilainya tidak tersembunyi dalam rumus.

Hindari mengubah riwayat penghuni lama menjadi nama penghuni baru pada baris yang sama. Pertahankan riwayat dengan baris periode atau ID kontrak unik. Dengan begitu, pembayaran dan tunggakan bulan lalu tetap dapat ditelusuri setelah kamar ditempati kembali.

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

### Bisakah template dipakai untuk beberapa bulan?
Bisanya, tetapi arsip bulanan lebih aman bila disimpan sebagai salinan file per periode. Gunakan satu sheet master untuk daftar kamar/penghuni dan sheet transaksi untuk periode tertentu, atau buat file bulanan dengan nama konsisten agar audit trail tidak bercampur.

### Apakah rumus cocok untuk mata uang dan format Indonesia?
Rumus Excel umumnya bekerja lintas locale, tetapi pemisah argumen bisa berubah menjadi titik koma atau format mata uang perlu disesuaikan. Pastikan angka tanpa simbol mata uang masuk ke sel numerik dan format tampilan rupiah diterapkan pada sel, bukan diketik sebagai teks.

### Bagaimana jika penghuni membayar lewat cicilan?
Catat setiap transaksi cicilan pada baris pembayaran atau kolom kumulatif yang jelas. Status Sebagian sebaiknya dihitung dari total pembayaran dalam periode dibandingkan tagihan periode, bukan dari jumlah baris transfer.

### Apakah template bisa dipakai oleh penjaga kos?
Bisa jika hak edit dibatasi dan satu orang bertanggung jawab menyetujui tutup buku. Untuk kolaborasi, buat folder arsip dan kontrol versi; hindari mengirim file utama ke banyak orang lewat nama yang sama untuk mencegah versi lama menimpa data terbaru.

## Checklist Tutup Buku Akhir Bulan

- Semua kamar terisi dan kosong telah diperbarui beserta penghuni aktif.
- Tagihan periode cocok dengan tarif, kontrak, diskon, dan prorata yang berlaku.
- Pemasukan bank/tunai dicocokkan ke bukti atau mutasi dan ditandai dengan tanggal serta penghuni.
- Pengeluaran memiliki bukti, kategori, dan pemasukan kembali listrik/token sudah dipisahkan dari biaya operasional.
- Ringkasan laba, tunggakan, status pembayaran, dan selisih kas ditinjau serta file disimpan sebagai arsip bulan tersebut.

## Baca Juga

- [Cara Rekap Keuangan Kos Bulanan Tanpa Buku Catatan](../cara-rekap-kos/index.html)
- [Panduan Lengkap Mengelola Kos 1–40 Kamar](../panduan-mengelola-kos-1-40-kamar/index.html)

Butuh alur yang lebih otomatis tanpa mengelola rumus spreadsheet? **Kosly** menyediakan Trial 7 Hari Gratis untuk mencoba pengelolaan kamar, penghuni, tagihan, dan rekap keuangan. Paket Bulanan Rp79.000 (coret Rp99.000) dan Paket Tahunan Rp750.000 (coret Rp948.000) tersedia untuk 1 properti hingga 40 kamar.

# Struktur Database Portofolio

Database portofolio disimpan di Supabase. Project URL dan publishable key disimpan di `.env.local`, yang diabaikan Git melalui aturan `.env*` di `.gitignore`.

## Tabel `projects`

Menyimpan data proyek portofolio Muhammad Resyan Azril Pratama.

| Kolom | Tipe | Keterangan |
| --- | --- | --- |
| `id` | `int8` | Primary key, nomor otomatis. |
| `created_at` | `timestamptz` | Waktu baris dibuat, terisi otomatis dengan `now()`. |
| `slug` | `text` | Penanda unik proyek pada URL, misalnya `junior-web-developer-modul-1`. |
| `judul` | `text` | Judul proyek. |
| `deskripsi` | `text` | Ringkasan singkat proyek. |
| `kategori` | `text` | Kategori proyek, misalnya HTML, CSS, atau JavaScript. |
| `minggu` | `text` | Minggu proyek dibuat, misalnya `Minggu 01`. |
| `fitur` | `text[]` | Daftar fitur atau hal yang dipelajari dalam bentuk array teks. |
| `gambar_url` | `text` | Alamat gambar proyek, misalnya `/projek1.png` untuk gambar di folder `public`. |

Row Level Security (RLS) aktif. Policy pembacaan proyek mengizinkan peran `anon` menjalankan `SELECT` pada baris proyek.

## Tabel `messages`

Menyimpan pesan yang dikirim melalui form kontak.

| Kolom | Tipe | Keterangan |
| --- | --- | --- |
| `id` | `int8` | Primary key, nomor otomatis. |
| `created_at` | `timestamptz` | Waktu pesan dibuat, terisi otomatis dengan `now()`. |
| `nama` | `text` | Nama pengirim. |
| `email` | `text` | Email pengirim. |
| `pesan` | `text` | Isi pesan. |

RLS aktif. Tanpa policy pembacaan, pengunjung tidak dapat membaca pesan. Policy `INSERT` untuk pengiriman pesan dibuat pada materi Minggu 15.

## Tabel `skills`

Daftar keahlian Muhammad Resyan Azril Pratama.

| Kolom | Tipe | Keterangan |
| --- | --- | --- |
| `id` | `int8` | Primary key, nomor otomatis 1, 2, 3, ... |
| `created_at` | `timestamptz` | Waktu baris dibuat, terisi otomatis dengan `now()`. |
| `nama` | `text` | Nama keahlian. |
| `level` | `text` | Dasar, Menengah, atau Mahir. |

RLS aktif. Policy `Pengunjung boleh membaca keahlian`: peran `anon` boleh `SELECT` semua baris.

"use client";

import { useState } from "react";

const kelasInput =
  "mt-1 w-full rounded-lg border border-gray-300 dark:border-slate-600 bg-white dark:bg-slate-800 p-2";

function validasiForm(form) {
  const errorBaru = {};

  if (form.nama.trim() === "") {
    errorBaru.nama = "Nama wajib diisi.";
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
    errorBaru.email = "Masukkan alamat email yang valid.";
  }
  if (form.telepon.replace(/\D/g, "").length < 10) {
    errorBaru.telepon = "Nomor HP minimal 10 angka.";
  }
  if (form.keperluan === "") {
    errorBaru.keperluan = "Pilih salah satu keperluan.";
  }
  if (form.pesan.trim().length < 10) {
    errorBaru.pesan = "Pesan minimal 10 karakter.";
  }

  return errorBaru;
}

export default function FormKontak() {
  const [form, setForm] = useState({
    nama: "",
    email: "",
    telepon: "",
    keperluan: "",
    pesan: "",
  });
  const [error, setError] = useState({});
  const [sudahDikirim, setSudahDikirim] = useState(false);
  const [berhasil, setBerhasil] = useState(false);

  function ubahIsian(e) {
    const { name, value } = e.target;
    const formBaru = { ...form, [name]: value };

    setForm(formBaru);
    setBerhasil(false);
    if (sudahDikirim) {
      setError(validasiForm(formBaru));
    }
  }

  function kirim(e) {
    e.preventDefault();
    const errorBaru = validasiForm(form);
    setError(errorBaru);
    setSudahDikirim(true);
    setBerhasil(Object.keys(errorBaru).length === 0);
  }

  return (
    <form onSubmit={kirim} noValidate className="space-y-4">
      <div>
        <label htmlFor="nama" className="block font-semibold">
          Nama lengkap
        </label>
        <input
          type="text"
          id="nama"
          name="nama"
          value={form.nama}
          onChange={ubahIsian}
          placeholder="Contoh: Budi Santoso"
          required
          className={kelasInput}
        />
        {error.nama && (
          <p className="mt-1 text-sm text-aksen">
            {error.nama}
          </p>
        )}
      </div>
      <div>
        <label htmlFor="email" className="block font-semibold">
          Email
        </label>
        <input
          type="email"
          id="email"
          name="email"
          value={form.email}
          onChange={ubahIsian}
          placeholder="nama@gmail.com"
          required
          className={kelasInput}
        />
        {error.email && (
          <p className="mt-1 text-sm text-aksen">
            {error.email}
          </p>
        )}
      </div>
      <div>
        <label htmlFor="telepon" className="block text-sm font-semibold">
          Nomor HP
        </label>
        <input
          type="tel"
          id="telepon"
          name="telepon"
          value={form.telepon}
          onChange={ubahIsian}
          placeholder="Contoh: 081234567890"
          required
          className={kelasInput}
        />
        {error.telepon && (
          <p className="mt-1 text-sm text-aksen">{error.telepon}</p>
        )}
      </div>
      <div>
        <label htmlFor="keperluan" className="block text-sm font-semibold">
          Keperluan
        </label>
        <select
          id="keperluan"
          name="keperluan"
          value={form.keperluan}
          onChange={ubahIsian}
          required
          className={kelasInput}
        >
          <option value="" disabled>
            -- Pilih keperluan --
          </option>
          <option value="kerja-sama">Kerja sama</option>
          <option value="pertanyaan">Pertanyaan</option>
          <option value="lainnya">Lainnya</option>
        </select>
        {error.keperluan && (
          <p className="mt-1 text-sm text-aksen">{error.keperluan}</p>
        )}
      </div>
      <div>
        <label htmlFor="pesan" className="block text-sm font-semibold">
          Pesan
        </label>
        <textarea
          id="pesan"
          name="pesan"
          rows={5}
          value={form.pesan}
          onChange={ubahIsian}
          placeholder="Tulis pesanmu di sini."
          required
          className={kelasInput}
        />
        {error.pesan && (
          <p className="mt-1 text-sm text-aksen">{error.pesan}</p>
        )}
      </div>
      <button
        type="submit"
        className="rounded-lg bg-aksen px-5 py-2 text-sm font-semibold text-white"
      >
        Kirim Pesan
      </button>
      {berhasil && (
        <p
          role="status"
          className="rounded-lg bg-green-50 p-3 text-sm text-green-800 dark:bg-green-950 dark:text-green-200"
        >
          Semua isian valid. Formulir berhasil diperiksa.
        </p>
      )}
      <p className="border-t border-gray-100 dark:border-slate-700 pt-3 text-xs text-gray-500 dark:text-gray-400">
        *Formulir belum mengirim pesan. Pengiriman pesan dipelajari di Minggu
        15.
      </p>
    </form>
  );
}

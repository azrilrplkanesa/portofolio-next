"use client";

import { useState } from "react";

const kelasInput =
  "mt-1 w-full rounded-lg border border-gray-300 dark:border-slate-600 bg-white dark:bg-slate-800 p-2";

export default function FormKontak() {
  const [nama, setNama] = useState("");
  const [email, setEmail] = useState("");
  const [error, setError] = useState({});

  function kirim(e) {
    e.preventDefault();
    const errorBaru = {};

    if (nama.trim() === "") {
      errorBaru.nama = "Nama wajib diisi.";
    }
    if (!email.includes("@")) {
      errorBaru.email =
        "Email harus memuat tanda @, contoh nama@gmail.com.";
    }

    setError(errorBaru);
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
          value={nama}
          onChange={(e) => setNama(e.target.value)}
          placeholder="Contoh: Budi Santoso"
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
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="nama@gmail.com"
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
          placeholder="Contoh: 081234567890"
          className={kelasInput}
        />
      </div>
      <div>
        <label htmlFor="keperluan" className="block text-sm font-semibold">
          Keperluan
        </label>
        <select
          id="keperluan"
          name="keperluan"
          required
          defaultValue=""
          className={kelasInput}
        >
          <option value="" disabled>
            -- Pilih keperluan --
          </option>
          <option value="kerja-sama">Kerja sama</option>
          <option value="pertanyaan">Pertanyaan</option>
          <option value="lainnya">Lainnya</option>
        </select>
      </div>
      <div>
        <label htmlFor="pesan" className="block text-sm font-semibold">
          Pesan
        </label>
        <textarea
          id="pesan"
          name="pesan"
          rows={5}
          placeholder="Tulis pesanmu di sini."
          required
          className={kelasInput}
        />
      </div>
      <button
        type="submit"
        className="rounded-lg bg-aksen px-5 py-2 text-sm font-semibold text-white"
      >
        Kirim Pesan
      </button>
      <p className="border-t border-gray-100 dark:border-slate-700 pt-3 text-xs text-gray-500 dark:text-gray-400">
        *Formulir belum mengirim pesan. Pengiriman pesan dipelajari di Minggu
        15.
      </p>
    </form>
  );
}

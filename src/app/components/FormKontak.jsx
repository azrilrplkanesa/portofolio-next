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
  if (form.hp.replace(/\D/g, "").length < 10) {
    errorBaru.hp = "Nomor HP minimal 10 angka.";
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
  const [nama, setNama] = useState("");
  const [email, setEmail] = useState("");
  const [hp, setHp] = useState("");
  const [keperluan, setKeperluan] = useState("");
  const [pesan, setPesan] = useState("");
  const [error, setError] = useState({});
  const [sudahDikirim, setSudahDikirim] = useState(false);
  const [berhasil, setBerhasil] = useState(false);

  const form = { nama, email, hp, keperluan, pesan };

  function ubahIsian(kolom, nilai, setNilai) {
    const formBaru = { ...form, [kolom]: nilai };

    setNilai(nilai);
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
          value={nama}
          onChange={(e) => ubahIsian("nama", e.target.value, setNama)}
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
          onChange={(e) => ubahIsian("email", e.target.value, setEmail)}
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
        <label htmlFor="hp" className="block text-sm font-semibold">
          Nomor HP
        </label>
        <input
          type="tel"
          id="hp"
          name="hp"
          value={hp}
          onChange={(e) => ubahIsian("hp", e.target.value, setHp)}
          placeholder="Contoh: 081234567890"
          className={kelasInput}
        />
        {error.hp && (
          <p className="mt-1 text-sm text-aksen">{error.hp}</p>
        )}
      </div>
      <div>
        <label htmlFor="keperluan" className="block text-sm font-semibold">
          Keperluan
        </label>
        <select
          id="keperluan"
          name="keperluan"
          value={keperluan}
          onChange={(e) =>
            ubahIsian("keperluan", e.target.value, setKeperluan)
          }
          className={kelasInput}
        >
          <option value="" disabled>
            -- Pilih keperluan --
          </option>
          <option value="bertanya">Bertanya</option>
          <option value="kerja-sama">Kerja sama proyek</option>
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
          value={pesan}
          onChange={(e) => ubahIsian("pesan", e.target.value, setPesan)}
          placeholder="Tulis pesanmu di sini."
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
      <p className="border-t border-gray-100 dark:border-slate-700 pt-3 text-xs text-gray-500 dark:text-gray-400">
        *Formulir belum mengirim pesan. Pengiriman pesan dipelajari di Minggu
        15.
      </p>
      {berhasil && (
        <p
          role="status"
          className="rounded-lg bg-green-100 p-3 text-green-800 dark:bg-green-900 dark:text-green-100"
        >
          Terima kasih, {nama}! Pesanmu sudah lolos pemeriksaan.
        </p>
      )}
    </form>
  );
}

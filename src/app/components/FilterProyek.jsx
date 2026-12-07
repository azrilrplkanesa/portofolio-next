"use client";

import { useState } from "react";
import ProyekCard from "@/app/components/ProyekCard";

const daftarKategori = ["Semua", "HTML", "CSS", "JavaScript", "Next.js"];
const tombolBiasa =
  "rounded-full border border-utama dark:border-sky-200 px-4 py-1 text-sm font-semibold text-utama dark:text-sky-200";
const tombolAktif =
  "rounded-full border border-aksen bg-aksen px-4 py-1 text-sm font-semibold text-white";

export default function FilterProyek({ proyek }) {
  const [kategori, setKategori] = useState("Semua");
  const [kata, setKata] = useState("");
  const kataKecil = kata.toLowerCase();
  const hasil = proyek.filter((p) => {
    const cocokKategori =
      kategori === "Semua" || p.kategori.includes(kategori);
    const cocokKata =
      p.judul.toLowerCase().includes(kataKecil) ||
      p.deskripsi.toLowerCase().includes(kataKecil);
    return cocokKategori && cocokKata;
  });

  return (
    <div className="mt-8">
      <div className="mb-6 flex flex-wrap gap-2">
        {daftarKategori.map((k) => (
          <button
            key={k}
            type="button"
            onClick={() => setKategori(k)}
            className={kategori === k ? tombolAktif : tombolBiasa}
          >
            {k}
          </button>
        ))}
      </div>
      <div className="mt-6">
        <label htmlFor="cari" className="block font-semibold">
          Cari proyek
        </label>
        <div className="mt-1 flex flex-col gap-2 sm:flex-row sm:items-center">
          <input
            type="text"
            id="cari"
            value={kata}
            onChange={(e) => setKata(e.target.value)}
            placeholder="Contoh: kalkulator"
            className="w-full rounded-lg border border-gray-300 dark:border-slate-600 bg-white dark:bg-slate-800 p-2 md:w-80"
          />
          {kata && (
            <button
              type="button"
              onClick={() => setKata("")}
              className="rounded-lg border border-utama dark:border-sky-200 px-4 py-2 text-sm font-semibold text-utama dark:text-sky-200"
            >
              Hapus pencarian
            </button>
          )}
        </div>
        <p className="mt-2 text-sm text-gray-600 dark:text-gray-300" aria-live="polite">
          Jumlah hasil: {hasil.length}
        </p>
      </div>
      <div className="mt-6 grid gap-6 md:grid-cols-3">
        {hasil.map((item) => (
          <ProyekCard key={item.slug} proyek={item} />
        ))}
      </div>
      {hasil.length === 0 && (
        <p className="mt-6 rounded-xl border border-dashed border-gray-300 dark:border-slate-600 p-6 text-center text-gray-600 dark:text-gray-300">
          Belum ada proyek yang cocok.
        </p>
      )}
    </div>
  );
}

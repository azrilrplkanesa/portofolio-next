"use client";

import { useState } from "react";
import ProyekCard from "@/app/components/ProyekCard";
import { Button } from "@/components/ui/button";

const daftarKategori = [
  "Semua",
  "HTML",
  "CSS",
  "JavaScript",
  "Next.js",
];

export default function FilterProyek({ proyek }) {
  const [kategori, setKategori] = useState("Semua");
  const [kata, setKata] = useState("");
  const kataKecil = kata.toLowerCase();
  const hasil = proyek.filter((p) => {
    const kategoriProyek = Array.isArray(p.kategori)
      ? p.kategori
      : p.kategori.split(",").map((item) => item.trim());
    const cocokKategori =
      kategori === "Semua" || kategoriProyek.includes(kategori);
    const cocokKata =
      p.judul.toLowerCase().includes(kataKecil) ||
      p.deskripsi.toLowerCase().includes(kataKecil);
    return cocokKategori && cocokKata;
  });

  return (
    <div className="mt-8">
      <div className="mb-6 flex flex-wrap gap-2">
        {daftarKategori.map((k) => (
          <Button
            key={k}
            type="button"
            variant={kategori === k ? "default" : "outline"}
            onClick={() => setKategori(k)}
          >
            {k}
          </Button>
        ))}
      </div>
      <div className="mt-6">
        <label htmlFor="cari" className="block font-semibold">
          Cari proyek
        </label>
        <input
          type="text"
          id="cari"
          value={kata}
          onChange={(e) => setKata(e.target.value)}
          placeholder="Contoh: kalkulator"
          className="mt-1 w-full rounded-lg border border-input bg-card p-2 md:w-80"
        />
        {kata !== "" && (
          <Button
            type="button"
            onClick={() => setKata("")}
            variant="link"
            className="mt-2 text-aksen"
          >
            Hapus pencarian
          </Button>
        )}
        <p
          className="mt-4 text-sm text-muted-foreground"
          aria-live="polite"
        >
          Menampilkan {hasil.length} dari {proyek.length} proyek
        </p>
      </div>
      <div className="mt-6 grid gap-6 md:grid-cols-3">
        {hasil.map((item) => (
          <ProyekCard key={item.slug} proyek={item} />
        ))}
      </div>
      {hasil.length === 0 && (
        <p className="mt-6 rounded-xl border border-dashed border-input p-6 text-center text-muted-foreground">
          Belum ada proyek yang cocok.
        </p>
      )}
    </div>
  );
}

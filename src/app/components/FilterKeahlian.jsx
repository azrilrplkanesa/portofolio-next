"use client";

import { useState } from "react";
import SkillCard from "@/app/components/SkillCard";

const levels = ["Semua", "Dasar", "Menengah", "Mahir"];

const tombolBiasa =
  "rounded-full border border-utama dark:border-sky-200 px-4 py-1 text-sm font-semibold text-utama dark:text-sky-200";
const tombolAktif =
  "rounded-full border border-aksen bg-aksen px-4 py-1 text-sm font-semibold text-white";

export default function FilterKeahlian({ skills }) {
  const [levelTerpilih, setLevelTerpilih] = useState("Semua");
  const hasil =
    levelTerpilih === "Semua"
      ? skills
      : skills.filter((skill) => skill.level === levelTerpilih);

  return (
    <div>
      <div className="mb-4 flex flex-wrap gap-2">
        {levels.map((level) => (
          <button
            key={level}
            type="button"
            onClick={() => setLevelTerpilih(level)}
            className={levelTerpilih === level ? tombolAktif : tombolBiasa}
          >
            {level}
          </button>
        ))}
      </div>
      <p className="mb-4 text-sm text-gray-600 dark:text-gray-400">
        Menampilkan {hasil.length} keahlian
      </p>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3">
        {hasil.map((skill) => (
          <SkillCard key={skill.nama} nama={skill.nama} level={skill.level} />
        ))}
      </div>
    </div>
  );
}

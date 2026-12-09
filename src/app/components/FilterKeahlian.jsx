"use client";

import { useState } from "react";
import SkillCard from "@/app/components/SkillCard";
import { Button } from "@/components/ui/button";

const levels = ["Semua", "Dasar", "Menengah", "Mahir"];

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
          <Button
            key={level}
            type="button"
            variant={levelTerpilih === level ? "default" : "outline"}
            onClick={() => setLevelTerpilih(level)}
          >
            {level}
          </Button>
        ))}
      </div>
      <p className="mb-4 text-sm text-muted-foreground">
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

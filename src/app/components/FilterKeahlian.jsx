import SkillCard from "@/app/components/SkillCard";

export default function FilterKeahlian({ skills }) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3">
      {skills.map((skill) => (
        <SkillCard key={skill.nama} nama={skill.nama} level={skill.level} />
      ))}
    </div>
  );
}

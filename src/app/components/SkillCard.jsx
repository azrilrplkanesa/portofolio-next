export default function SkillCard({ nama, level }) {
  return (
    <div className="rounded-lg border border-border bg-card p-4 shadow-sm">
      <h3 className="text-base font-semibold text-foreground">{nama}</h3>
      <p className="mt-1 text-sm text-muted-foreground">Level: {level}</p>
    </div>
  );
}
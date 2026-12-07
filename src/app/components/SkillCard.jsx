export default function SkillCard({ nama, level }) {
  return (
    <div className="rounded-lg border border-gray-200 dark:border-slate-700 bg-white dark:bg-slate-800 p-4 shadow-sm">
      <h3 className="text-base font-semibold text-black dark:text-white">{nama}</h3>
      <p className="mt-1 text-sm text-gray-600 dark:text-gray-300">Level: {level}</p>
    </div>
  );
}
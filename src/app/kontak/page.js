import FormKontak from "@/app/components/FormKontak";

export const metadata = {
  title: "Kontak",
  description:
    "Hubungi Muhammad Resyan Azril Pratama melalui form kontak, email, atau GitHub.",
};

export default function Kontak() {
  return (
    <main className="mx-auto w-full max-w-3xl px-4 py-10">
      <h1 className="text-3xl font-bold text-utama dark:text-sky-200 md:text-4xl">
        Hubungi Saya
      </h1>
      <p className="mt-3 text-gray-600 dark:text-gray-300">
        Punya pertanyaan atau ingin bekerja sama? Isi form berikut.
      </p>

      <div className="mt-6 grid items-stretch gap-6 md:grid-cols-[2fr_1fr]">
        <div className="rounded-xl border border-gray-100 dark:border-slate-700 bg-white dark:bg-slate-800 p-6 shadow-sm">
          <FormKontak />
        </div>

        <aside className="rounded-xl border border-gray-100 dark:border-slate-700 bg-white dark:bg-slate-800 p-6 shadow-sm">
          <h2 className="text-lg font-bold text-utama dark:text-sky-200">Temukan Saya di</h2>
          <div className="mt-4 space-y-4 text-sm">
            <a
              href="https://github.com/azrilrplkanesa"
              target="_blank"
              rel="noreferrer"
              className="block text-aksen hover:underline"
            >
              GitHub →
            </a>
            <a
              href="mailto:azrilrplkanesa@gmail.com"
              className="block break-all text-aksen hover:underline"
            >
              azrilrplkanesa@gmail.com
            </a>
          </div>
        </aside>
      </div>
    </main>
  );
}
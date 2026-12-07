export const metadata = {
  title: "Tentang",
  description:
    "Cerita, hobi, cita-cita, dan jadwal belajar Muhammad Resyan Azril Pratama.",
};

export default function Tentang() {
  return (
    <main className="mx-auto max-w-5xl px-4 py-10">
      <h1 className="text-3xl font-bold text-utama dark:text-sky-200 md:text-4xl">
        Tentang Saya
      </h1>
      <section className="mt-6 rounded-xl border border-gray-100 dark:border-slate-700 bg-white dark:bg-slate-800 p-6 shadow-sm">
        <h2 className="text-xl font-bold text-utama dark:text-sky-200">Perkenalan</h2>
        <p className="mt-3 leading-7 text-gray-700 dark:text-gray-200">
          Saya tinggal di Malang dan senang mencoba hal baru di dunia teknologi.
          Saya ingin bisa membuat website yang bermanfaat untuk sekolah dan UMKM
          di sekitar rumah.
        </p>
      </section>

      <div className="mt-6 grid gap-6 md:grid-cols-2">
        <section className="rounded-xl border border-gray-100 dark:border-slate-700 bg-white dark:bg-slate-800 p-6 shadow-sm">
          <h2 className="text-xl font-bold text-utama dark:text-sky-200">Hobi</h2>
          <ul className="mt-3 list-inside list-disc space-y-2 text-gray-700 dark:text-gray-200">
            <li>Bermain sepak bola</li>
            <li>Bermain game</li>
            <li>Running</li>
          </ul>
        </section>

        <section className="rounded-xl border border-gray-100 dark:border-slate-700 bg-white dark:bg-slate-800 p-6 shadow-sm">
          <h2 className="text-xl font-bold text-utama dark:text-sky-200">Cita-cita</h2>
          <p className="mt-3 text-gray-700 dark:text-gray-200">
            Menjadi <strong>Full Stack Web Developer</strong>. Langkah yang saya
            rencanakan:
          </p>
          <ol className="mt-3 list-inside list-decimal space-y-2 text-gray-700 dark:text-gray-200">
            <li>Menuntaskan Kelas Industri UBIG</li>
            <li>Bekerja sebagai Web Developer</li>
            <li>Magang di perusahaan teknologi</li>
          </ol>
        </section>
      </div>

      <section className="mt-6 rounded-xl border border-gray-100 dark:border-slate-700 bg-white dark:bg-slate-800 p-6 shadow-sm">
        <h2 className="mb-4 text-xl font-bold text-utama dark:text-sky-200">Jadwal Belajar</h2>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[480px] border-collapse text-left text-sm">
            <thead className="bg-blue-800 dark:bg-slate-900 text-white">
              <tr>
                <th className="rounded-tl-lg px-3 py-4 font-semibold">Hari</th>
                <th className="px-3 py-4 font-semibold">Waktu</th>
                <th className="rounded-tr-lg px-3 py-4 font-semibold">
                  Kegiatan
                </th>
              </tr>
            </thead>
            <tbody className="text-gray-600 dark:text-gray-300">
              <tr className="border-b border-gray-100 dark:border-slate-700">
                <td className="px-3 py-4 font-medium">Senin</td>
                <td className="px-3 py-4">19.00-20.00</td>
                <td className="px-3 py-4">Membaca ulang modul</td>
              </tr>
              <tr className="border-b border-gray-100 dark:border-slate-700">
                <td className="px-3 py-4 font-medium">Rabu</td>
                <td className="px-3 py-4">19.00-21.00</td>
                <td className="px-3 py-4">Mengerjakan tugas praktik</td>
              </tr>
              <tr>
                <td className="px-3 py-4 font-medium">Jumat</td>
                <td className="px-3 py-4">19.30-20.30</td>
                <td className="px-3 py-4">Merekam video dan menulis laporan</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </main>
  );
}
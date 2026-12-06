export const metadata = {
  title: "Kontak",
  description:
    "Hubungi Muhammad Resyan Azril Pratama melalui form kontak, email, atau GitHub.",
};

export default function Kontak() {
  return (
    <main className="mx-auto w-full max-w-3xl px-4 py-10">
      <h1 className="text-3xl font-bold text-utama md:text-4xl">
        Hubungi Saya
      </h1>
      <p className="mt-3 text-gray-600">
        Punya pertanyaan atau ingin bekerja sama? Isi form berikut.
      </p>

      <div className="mt-6 grid items-stretch gap-6 md:grid-cols-[2fr_1fr]">
        <form className="space-y-4 rounded-xl border border-gray-100 bg-white p-6 shadow-sm">
          <div>
            <label htmlFor="nama" className="block text-sm font-semibold">
              Nama lengkap
            </label>
            <input
              type="text"
              id="nama"
              name="nama"
              placeholder="Contoh: Budi Santoso"
              required
              className="mt-1 w-full rounded-lg border border-gray-300 bg-white p-2 text-sm"
            />
          </div>
          <div>
            <label htmlFor="email" className="block text-sm font-semibold">
              Email
            </label>
            <input
              type="email"
              id="email"
              name="email"
              placeholder="nama@gmail.com"
              required
              className="mt-1 w-full rounded-lg border border-gray-300 bg-white p-2 text-sm"
            />
          </div>
          <div>
            <label htmlFor="telepon" className="block text-sm font-semibold">
              Nomor HP
            </label>
            <input
              type="tel"
              id="telepon"
              name="telepon"
              placeholder="Contoh: 081234567890"
              className="mt-1 w-full rounded-lg border border-gray-300 bg-white p-2 text-sm"
            />
          </div>
          <div>
            <label htmlFor="keperluan" className="block text-sm font-semibold">
              Keperluan
            </label>
            <select
              id="keperluan"
              name="keperluan"
              required
              defaultValue=""
              className="mt-1 w-full rounded-lg border border-gray-300 bg-white p-2 text-sm"
            >
              <option value="" disabled>
                -- Pilih keperluan --
              </option>
              <option value="kerja-sama">Kerja sama</option>
              <option value="pertanyaan">Pertanyaan</option>
              <option value="lainnya">Lainnya</option>
            </select>
          </div>
          <div>
            <label htmlFor="pesan" className="block text-sm font-semibold">
              Pesan
            </label>
            <textarea
              id="pesan"
              name="pesan"
              rows={5}
              placeholder="Tulis pesanmu di sini."
              required
              className="mt-1 w-full rounded-lg border border-gray-300 bg-white p-2 text-sm"
            />
          </div>
          <button
            type="button"
            className="rounded-lg bg-aksen px-5 py-2 text-sm font-semibold text-white"
          >
            Kirim Pesan
          </button>
          <p className="border-t border-gray-100 pt-3 text-xs text-gray-500">
            *Formulir belum mengirim pesan. Pengiriman pesan dipelajari di
            Minggu 15.
          </p>
        </form>

        <aside className="rounded-xl border border-gray-100 bg-white p-6 shadow-sm">
          <h2 className="text-lg font-bold text-utama">Temukan Saya di</h2>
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
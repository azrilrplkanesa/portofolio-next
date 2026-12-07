import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto flex w-full max-w-5xl flex-1 items-center justify-center px-4 py-16">
      <section className="text-center">
        <p className="text-6xl font-bold text-aksen">404</p>
        <h1 className="mt-4 text-3xl font-bold text-utama dark:text-sky-200">
          Halaman tidak ditemukan
        </h1>
        <p className="mt-3 text-gray-600 dark:text-gray-300">
          Alamat yang kamu buka tidak ada atau sudah dipindahkan.
        </p>
        <Link
          href="/"
          className="mt-6 inline-block rounded-lg bg-utama px-5 py-2 font-semibold text-white hover:opacity-90"
        >
          Kembali ke Beranda
        </Link>
      </section>
    </main>
  );
}

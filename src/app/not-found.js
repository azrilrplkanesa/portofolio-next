import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto flex w-full max-w-5xl flex-1 items-center justify-center px-4 py-16">
      <section className="text-center">
        <p className="text-6xl font-bold text-aksen">404</p>
        <h1 className="mt-4 text-3xl font-bold text-primary">
          Halaman tidak ditemukan
        </h1>
        <p className="mt-3 text-muted-foreground">
          Alamat yang kamu buka tidak ada atau sudah dipindahkan.
        </p>
        <Link
          href="/"
          className="mt-6 inline-block rounded-lg bg-primary px-5 py-2 font-semibold text-primary-foreground hover:opacity-90"
        >
          Kembali ke Beranda
        </Link>
      </section>
    </main>
  );
}

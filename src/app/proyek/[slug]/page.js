import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { supabase } from "@/lib/supabase";
import { proyek as proyekLokal } from "@/data/proyek";

async function ambilProyek(slug) {
  if (process.env.NODE_ENV === "development") {
    return proyekLokal.find((item) => item.slug === slug) ?? null;
  }

  const { data: item, error } = await supabase
    .from("projects")
    .select("*")
    .eq("slug", slug)
    .maybeSingle();

  if (error) {
    throw new Error(`Gagal mengambil detail proyek dari Supabase: ${error.message}`);
  }

  return item;
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const item = await ambilProyek(slug);

  if (item) {
    return {
      title: item.judul,
      description: item.deskripsiDetail ?? item.deskripsi,
    };
  }

  return { title: "Proyek tidak ditemukan" };
}

export default async function DetailProyek({ params }) {
  const { slug } = await params;
  const item = await ambilProyek(slug);

  if (!item) {
    notFound();
  }

  return (
    <main className="mx-auto max-w-3xl px-4 py-10">
      <Link
        href="/proyek"
        className="mb-4 inline-flex items-center gap-2 text-sm text-muted-foreground hover:underline"
      >
        ← Kembali ke daftar proyek
      </Link>
      <h1 className="mt-4 text-3xl font-bold text-primary md:text-4xl">
        {item.judul}
      </h1>
      <div className="mt-3 flex items-center gap-3">
        <Badge>{item.kategori}</Badge>
        <span className="text-muted-foreground">Dibuat di {item.minggu}</span>
      </div>
      <Image
        src={item.gambar_url ?? item.gambar}
        alt={`Tangkapan layar ${item.judul}`}
        width={640}
        height={420}
        loading="eager"
        className="mt-6 h-auto w-full rounded-xl border border-border"
      />
      <p className="mt-6 text-lg">{item.deskripsiDetail ?? item.deskripsi}</p>
      <Separator className="my-8" />
      <h2 className="text-2xl font-bold text-primary">
        Yang Saya Pelajari
      </h2>
      <ul className="mt-3 list-disc pl-5">
        {item.fitur.map((f) => (
          <li key={f}>{f}</li>
        ))}
      </ul>
    </main>
  );
}

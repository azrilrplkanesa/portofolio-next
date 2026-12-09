import Link from "next/link";
import Hero from "@/app/components/Hero";
import FilterKeahlian from "@/app/components/FilterKeahlian";
import ProyekCard from "@/app/components/ProyekCard";
import { supabase } from "@/lib/supabase";
import { buttonVariants } from "@/components/ui/button";
import { proyek as proyekLokal } from "@/data/proyek";

const skills = [
  { nama: "HTML", level: "Menengah" },
  { nama: "CSS", level: "Menengah" },
  { nama: "Git dan GitHub", level: "Dasar" },
  { nama: "Desain poster dengan Canva", level: "Mahir" },
  { nama: "JavaScript", level: "Dasar" },
];

export default async function Home() {
  const { data: proyekTerbaru, error } =
    process.env.NODE_ENV === "development"
      ? { data: proyekLokal.slice(0, 3), error: null }
      : await supabase
          .from("projects")
          .select("*")
          .order("created_at", { ascending: true })
          .limit(3);

  return (
    <main className="mx-auto w-full max-w-5xl space-y-6 px-4 py-10">
      <Hero
        nama="Muhammad Resyan Azril Pratama"
        tagline="Siswa Kelas X SMK, calon Junior Web Developer di Kelas Industri UBIG."
      />

      <section
        id="keahlian"
        className="scroll-mt-6"
      >
        <h2 className="mb-4 text-xl font-bold text-foreground">Keahlian</h2>
        <FilterKeahlian skills={skills} />
      </section>

      <section className="mt-10">
        <h2 className="mb-4 text-2xl font-bold text-primary">Proyek Terbaru</h2>
        <div className="grid gap-6 md:grid-cols-3">
          {error ? (
            <p className="col-span-full rounded-xl border border-dashed border-input p-6 text-center text-aksen">
              Proyek terbaru gagal dimuat: {error.message}
            </p>
          ) : proyekTerbaru?.length ? (
            proyekTerbaru.map((item) => (
              <ProyekCard key={item.slug} proyek={item} />
            ))
          ) : (
            <p className="col-span-full rounded-xl border border-dashed border-input p-6 text-center text-muted-foreground">
              Belum ada proyek terbaru.
            </p>
          )}
        </div>
        <Link
          href="/proyek"
          className={buttonVariants({ size: "lg", className: "mt-6" })}
        >
          Lihat semua proyek
        </Link>
      </section>
    </main>
  );
}

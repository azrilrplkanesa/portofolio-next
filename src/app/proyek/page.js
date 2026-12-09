import FilterProyek from "@/app/components/FilterProyek";
import { supabase } from "@/lib/supabase";
import { proyek as proyekLokal } from "@/data/proyek";

export const metadata = {
  title: "Proyek",
  description:
    "Daftar proyek HTML, CSS, dan JavaScript karya Muhammad Resyan Azril Pratama.",
};

export default async function DaftarProyek() {
  const { data: proyek, error } =
    process.env.NODE_ENV === "development"
      ? { data: proyekLokal, error: null }
      : await supabase
          .from("projects")
          .select("*")
          .order("created_at");

  return (
    <main className="mx-auto w-full max-w-5xl px-4 py-10">
      <h1 className="text-3xl font-bold text-primary md:text-4xl">Proyek Saya</h1>
      <p className="mt-3 text-lg text-muted-foreground">
        Kumpulan hasil belajar saya di Kelas Industri UBIG. Klik kartu untuk melihat
        detailnya.
      </p>

      {error && (
        <p className="mt-8 rounded-xl border border-dashed border-input p-6 text-center text-aksen">
          Data proyek gagal dimuat: {error.message}
        </p>
      )}
      {!error && proyek?.length === 0 && (
        <p className="mt-8 rounded-xl border border-dashed border-input p-6 text-center text-muted-foreground">
          Belum ada proyek di database.
        </p>
      )}
      {!error && proyek && proyek.length > 0 && (
        <FilterProyek proyek={proyek} />
      )}
    </main>
  );
}
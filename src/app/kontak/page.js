import FormKontak from "@/app/components/FormKontak";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export const metadata = {
  title: "Kontak",
  description:
    "Hubungi Muhammad Resyan Azril Pratama melalui form kontak, email, atau GitHub.",
};

export default function Kontak() {
  return (
    <main className="mx-auto w-full max-w-3xl px-4 py-10">
      <h1 className="text-3xl font-bold text-primary md:text-4xl">
        Hubungi Saya
      </h1>
      <p className="mt-3 text-muted-foreground">
        Punya pertanyaan atau ingin bekerja sama? Isi form berikut.
      </p>

      <div className="mt-6 grid items-stretch gap-6 md:grid-cols-3">
        <Card className="md:col-span-2">
          <CardContent>
            <FormKontak />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg font-bold text-primary">
              Temukan Saya di
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4 text-sm">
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
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
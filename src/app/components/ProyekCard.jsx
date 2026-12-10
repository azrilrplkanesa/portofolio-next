import Image from "next/image";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default function ProyekCard({ proyek }) {
  const gambar = proyek.gambar_url ?? proyek.gambar;
  const kategori = Array.isArray(proyek.kategori)
    ? proyek.kategori
    : proyek.kategori.split(",").map((item) => item.trim());

  return (
    <Link
      href={`/proyek/${proyek.slug}`}
      className="block h-full rounded-xl hover:shadow-md"
    >
      <Card className="h-full">
        <Image
          src={gambar}
          alt={`Tangkapan layar ${proyek.judul}`}
          width={640}
          height={420}
          loading="eager"
          className="h-auto w-full"
        />
        <CardHeader>
          <div className="flex flex-wrap gap-2">
            {kategori.map((item) => (
              <Badge
                key={item}
                variant={
                  ["html", "css", "javascript"].includes(item.toLowerCase())
                    ? item.toLowerCase()
                    : "secondary"
                }
              >
                {item}
              </Badge>
            ))}
          </div>
          <CardTitle className="text-lg text-primary">
            {proyek.judul}
          </CardTitle>
          <CardDescription>{proyek.deskripsi}</CardDescription>
        </CardHeader>
      </Card>
    </Link>
  );
}
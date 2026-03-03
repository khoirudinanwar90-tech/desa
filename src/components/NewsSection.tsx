
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Calendar, ArrowRight, User } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const latestNews = [
  {
    id: "1",
    title: "Pesta Panen Raya Desa Insight 2024",
    excerpt: "Warga desa merayakan hasil panen yang melimpah tahun ini dengan berbagai atraksi budaya.",
    date: "12 Mei 2024",
    author: "Admin Desa",
    image: PlaceHolderImages.find(img => img.id === "news-1")?.imageUrl
  },
  {
    id: "2",
    title: "Pembangunan Jalan Desa Tahap II Selesai",
    excerpt: "Infrastruktur jalan penghubung antar dusun kini telah rampung dan siap digunakan warga.",
    date: "08 Mei 2024",
    author: "Sekretaris Desa",
    image: PlaceHolderImages.find(img => img.id === "news-2")?.imageUrl
  },
  {
    id: "3",
    title: "Musrenbangdes: Rencana Strategis 2025",
    excerpt: "Pertemuan warga untuk menentukan prioritas pembangunan desa di tahun mendatang.",
    date: "01 Mei 2024",
    author: "Kepala Desa",
    image: PlaceHolderImages.find(img => img.id === "news-3")?.imageUrl
  }
];

export function NewsSection() {
  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">Berita & Artikel Terkini</h2>
            <p className="text-muted-foreground text-lg">
              Ikuti perkembangan terbaru, kegiatan masyarakat, dan kebijakan pemerintah desa kami.
            </p>
          </div>
          <Button asChild variant="outline" className="rounded-full border-primary text-primary hover:bg-primary hover:text-white">
            <Link href="/berita" className="gap-2">Lihat Semua Berita <ArrowRight size={16} /></Link>
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {latestNews.map((news) => (
            <Card key={news.id} className="group overflow-hidden border-none shadow-xl hover:shadow-2xl transition-all duration-300 flex flex-col h-full bg-white">
              <div className="relative h-56 overflow-hidden">
                <Image
                  src={news.image || "https://picsum.photos/600/400"}
                  alt={news.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <CardHeader className="p-6">
                <div className="flex items-center gap-4 text-sm text-muted-foreground mb-3">
                  <span className="flex items-center gap-1"><Calendar size={14} /> {news.date}</span>
                  <span className="flex items-center gap-1"><User size={14} /> {news.author}</span>
                </div>
                <CardTitle className="text-xl group-hover:text-primary transition-colors line-clamp-2 leading-snug">
                  {news.title}
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6 pt-0 flex-grow">
                <p className="text-muted-foreground line-clamp-3">
                  {news.excerpt}
                </p>
              </CardContent>
              <CardFooter className="p-6 pt-0">
                <Button asChild variant="link" className="p-0 text-primary hover:text-primary/80">
                  <Link href={`/berita/${news.id}`} className="gap-2">Baca Selengkapnya <ArrowRight size={16} /></Link>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}


import { Hero } from "@/components/Hero";
import { NewsSection } from "@/components/NewsSection";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Button } from "@/components/ui/button";
import { Users, Landmark, Map, Award, ArrowRight } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

export default function Home() {
  const stats = [
    { label: "Total Penduduk", value: "3,450", icon: <Users size={24} /> },
    { label: "Luas Wilayah", value: "12.5 km²", icon: <Map size={24} /> },
    { label: "Dusun", value: "5 Unit", icon: <Landmark size={24} /> },
    { label: "Penghargaan", value: "12", icon: <Award size={24} /> },
  ];

  return (
    <div className="flex flex-col">
      <Hero />

      {/* Stats Section */}
      <section className="bg-primary py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, i) => (
              <div key={i} className="flex flex-col items-center text-center text-white">
                <div className="bg-white/20 p-4 rounded-full mb-4">
                  {stat.icon}
                </div>
                <div className="text-3xl font-bold mb-1">{stat.value}</div>
                <div className="text-primary-foreground/80 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Brief Section */}
      <section className="py-24 bg-white overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="relative">
              <div className="absolute -top-10 -left-10 w-40 h-40 bg-secondary rounded-full -z-10" />
              <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                <Image
                  src={PlaceHolderImages.find(img => img.id === "village-activity")?.imageUrl || "https://picsum.photos/800/600"}
                  alt="Aktivitas Desa"
                  width={800}
                  height={600}
                  className="object-cover"
                />
              </div>
              <div className="absolute -bottom-8 -right-8 bg-white p-6 rounded-2xl shadow-xl border-l-4 border-primary max-w-xs">
                <p className="font-bold text-foreground mb-2">"Desa Mandiri Terbaik 2023"</p>
                <p className="text-sm text-muted-foreground">Penghargaan tingkat provinsi untuk inovasi tata kelola digital.</p>
              </div>
            </div>

            <div className="space-y-6">
              <h4 className="text-primary font-bold tracking-widest uppercase text-sm">Selamat Datang</h4>
              <h2 className="text-4xl md:text-5xl font-bold text-foreground">Sekilas Tentang Desa Insight</h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Desa Insight merupakan daerah yang memiliki potensi alam luar biasa dengan masyarakat yang menjunjung tinggi nilai gotong royong. 
                Kami terus berinovasi untuk memberikan pelayanan terbaik bagi warga.
              </p>
              <div className="space-y-4 py-4">
                {[
                  "Pelayanan Administrasi Cepat",
                  "Transparansi Anggaran Desa",
                  "Pemberdayaan UMKM Lokal",
                  "Lingkungan Hijau & Berkelanjutan"
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center">
                      <div className="w-2 h-2 rounded-full bg-primary" />
                    </div>
                    <span className="font-medium">{item}</span>
                  </div>
                ))}
              </div>
              <Button asChild size="lg" className="rounded-full gap-2">
                <Link href="/profil">Baca Selengkapnya <ArrowRight size={18} /></Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <NewsSection />

      {/* Call to Action Section */}
      <section className="py-24 bg-secondary">
        <div className="container mx-auto px-4 text-center max-w-4xl">
          <h2 className="text-3xl md:text-5xl font-bold mb-8 text-foreground leading-tight">
            Punya Pertanyaan atau Keluhan? Kami Siap Melayani Anda
          </h2>
          <p className="text-xl text-muted-foreground mb-10 leading-relaxed">
            Pemerintah desa selalu membuka pintu bagi setiap aspirasi masyarakat untuk kemajuan bersama.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" className="rounded-full px-10 text-lg">
              <Link href="/kontak">Hubungi Kami</Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="rounded-full px-10 text-lg border-primary text-primary hover:bg-primary hover:text-white">
              <Link href="/pengumuman">Cek Pengumuman</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}

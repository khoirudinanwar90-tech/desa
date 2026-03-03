
import { Button } from "@/components/ui/button";
import { ArrowRight, Info } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export function Hero() {
  const heroImage = PlaceHolderImages.find(img => img.id === "village-hero");

  return (
    <section className="relative h-screen flex items-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src={heroImage?.imageUrl || "https://picsum.photos/seed/hero/1200/600"}
          alt="Desa Insight Landscape"
          fill
          className="object-cover"
          priority
          data-ai-hint="village rice-fields"
        />
        <div className="absolute inset-0 bg-black/40 z-10" />
      </div>

      <div className="container mx-auto px-4 relative z-20 pt-16">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/20 backdrop-blur-md text-primary-foreground border border-primary/30 text-sm font-medium mb-6">
            <span className="animate-pulse inline-block w-2 h-2 rounded-full bg-primary" />
            Portal Resmi Pemerintahan Desa
          </div>
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight drop-shadow-lg">
            Membangun <span className="text-primary italic">Masa Depan</span> dari Desa
          </h1>
          <p className="text-xl text-white/90 mb-10 leading-relaxed max-w-2xl drop-shadow-md">
            Selamat datang di portal informasi resmi Desa Insight. Kami berkomitmen untuk transparansi, 
            akuntabilitas, dan pelayanan publik yang unggul bagi seluruh warga desa.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Button asChild size="lg" className="rounded-full text-lg px-8 gap-2">
              <Link href="/profil">
                Jelajahi Desa <ArrowRight size={20} />
              </Link>
            </Button>
            <Button asChild size="lg" variant="secondary" className="rounded-full text-lg px-8 gap-2 bg-white/10 text-white hover:bg-white/20 border-white/20 backdrop-blur-sm">
              <Link href="/kontak">
                Hubungi Kami <Info size={20} />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

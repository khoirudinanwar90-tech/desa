
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { CheckCircle2, Target, History, Users2 } from "lucide-react";

export default function ProfilePage() {
  return (
    <div className="pt-24">
      <div className="bg-primary py-24 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/4 w-96 h-96 bg-white/10 rounded-full blur-3xl" />
        <div className="container mx-auto px-4 relative z-10 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">Profil Desa Insight</h1>
          <p className="text-xl text-primary-foreground/80 max-w-2xl mx-auto">
            Mengenal lebih dekat sejarah, visi, dan misi kami dalam membangun masyarakat yang sejahtera.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-20">
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-32">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 text-primary font-bold tracking-widest uppercase text-sm">
              <History size={18} /> Sejarah Desa
            </div>
            <h2 className="text-3xl md:text-4xl font-bold">Warisan Budaya & Pertumbuhan</h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Desa Insight didirikan pada tahun 1950-an sebagai pemukiman agraris yang subur. Nama 'Insight' 
              melambangkan visi pendahulu kami untuk selalu memiliki wawasan ke depan dalam mengelola sumber daya alam.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Dari sebuah kampung kecil, kini kami bertransformasi menjadi desa percontohan digital yang 
              tetap menjaga kelestarian tradisi dan nilai gotong royong sebagai fondasi utama kemajuan.
            </p>
          </div>
          <div className="relative rounded-3xl overflow-hidden shadow-2xl h-[400px]">
            <Image
              src={PlaceHolderImages.find(img => img.id === "village-hero")?.imageUrl || ""}
              alt="Sejarah Desa"
              fill
              className="object-cover"
            />
          </div>
        </div>

        <div id="visi-misi" className="bg-white rounded-[3rem] p-8 md:p-20 shadow-xl border mb-32 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-8 opacity-5">
            <Target size={200} />
          </div>
          <div className="grid lg:grid-cols-2 gap-20 relative z-10">
            <div>
              <div className="bg-primary/10 w-16 h-16 rounded-2xl flex items-center justify-center text-primary mb-8">
                <Target size={32} />
              </div>
              <h2 className="text-4xl font-bold mb-8">Visi Kami</h2>
              <p className="text-2xl font-medium text-foreground leading-tight italic">
                "Menjadi desa mandiri, transparan, dan berkelanjutan berbasis potensi lokal dan teknologi digital tahun 2029."
              </p>
            </div>
            <div className="space-y-8">
              <h2 className="text-3xl font-bold mb-8">Misi Kami</h2>
              <ul className="space-y-6">
                {[
                  "Meningkatkan tata kelola pemerintahan desa yang bersih dan transparan.",
                  "Mendorong pertumbuhan ekonomi masyarakat melalui pemberdayaan UMKM.",
                  "Meningkatkan kualitas sumber daya manusia melalui layanan pendidikan dan kesehatan.",
                  "Melestarikan lingkungan hidup dan infrastruktur pedesaan secara berkelanjutan.",
                  "Memanfaatkan teknologi informasi untuk pelayanan publik yang prima."
                ].map((misi, i) => (
                  <li key={i} className="flex gap-4">
                    <div className="shrink-0 mt-1 text-primary">
                      <CheckCircle2 size={24} />
                    </div>
                    <p className="text-lg text-muted-foreground">{misi}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="text-center space-y-4 mb-20">
          <div className="inline-flex items-center gap-2 text-primary font-bold tracking-widest uppercase text-sm">
            <Users2 size={18} /> Nilai Utama
          </div>
          <h2 className="text-3xl md:text-5xl font-bold">Karakter Masyarakat Kami</h2>
          <div className="grid md:grid-cols-3 gap-8 pt-12">
            {[
              { title: "Gotong Royong", desc: "Saling membantu dalam membangun infrastruktur dan sosial desa." },
              { title: "Religius", desc: "Masyarakat yang taat dalam menjalankan nilai-nilai agama dan etika." },
              { title: "Inovatif", desc: "Terbuka terhadap teknologi baru untuk kemudahan hidup sehari-hari." }
            ].map((value, i) => (
              <div key={i} className="p-8 rounded-2xl bg-secondary/30 border border-secondary text-center hover:bg-primary hover:text-white transition-all duration-300">
                <h3 className="text-xl font-bold mb-4">{value.title}</h3>
                <p className="opacity-80">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

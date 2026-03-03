
import { Leaf, Mail, MapPin, Phone, Facebook, Twitter, Instagram } from "lucide-react";
import Link from "next/link";

export function Footer() {
  return (
    <footer className="bg-foreground text-background pt-16 pb-8">
      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
        <div className="space-y-4">
          <Link href="/" className="flex items-center gap-2">
            <Leaf className="text-primary h-8 w-8" />
            <span className="text-2xl font-bold">Desa Insight</span>
          </Link>
          <p className="text-muted-foreground leading-relaxed">
            Membangun desa yang modern, mandiri, dan transparan melalui teknologi informasi terpadu.
          </p>
          <div className="flex gap-4">
            <Link href="#" className="p-2 bg-white/10 rounded-full hover:bg-primary transition-colors">
              <Facebook size={20} />
            </Link>
            <Link href="#" className="p-2 bg-white/10 rounded-full hover:bg-primary transition-colors">
              <Twitter size={20} />
            </Link>
            <Link href="#" className="p-2 bg-white/10 rounded-full hover:bg-primary transition-colors">
              <Instagram size={20} />
            </Link>
          </div>
        </div>

        <div>
          <h3 className="text-lg font-bold mb-6 text-primary">Tautan Cepat</h3>
          <ul className="space-y-3 text-muted-foreground">
            <li><Link href="/profil" className="hover:text-primary transition-colors">Profil Desa</Link></li>
            <li><Link href="/penduduk" className="hover:text-primary transition-colors">Data Penduduk</Link></li>
            <li><Link href="/berita" className="hover:text-primary transition-colors">Berita Terkini</Link></li>
            <li><Link href="/pengumuman" className="hover:text-primary transition-colors">Pengumuman</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="text-lg font-bold mb-6 text-primary">Kontak Kami</h3>
          <ul className="space-y-4 text-muted-foreground">
            <li className="flex items-start gap-3">
              <MapPin className="text-primary mt-1 shrink-0" size={18} />
              <span>Jl. Raya Desa No. 1, Kecamatan Makmur, Kabupaten Sejahtera, 12345</span>
            </li>
            <li className="flex items-center gap-3">
              <Phone className="text-primary shrink-0" size={18} />
              <span>+62 812 3456 7890</span>
            </li>
            <li className="flex items-center gap-3">
              <Mail className="text-primary shrink-0" size={18} />
              <span>info@desainsight.gov.id</span>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-lg font-bold mb-6 text-primary">Jam Operasional</h3>
          <ul className="space-y-3 text-muted-foreground">
            <li className="flex justify-between">
              <span>Senin - Kamis:</span>
              <span>08:00 - 15:00</span>
            </li>
            <li className="flex justify-between">
              <span>Jumat:</span>
              <span>08:00 - 11:30</span>
            </li>
            <li className="flex justify-between">
              <span>Sabtu - Minggu:</span>
              <span className="text-red-400">Tutup</span>
            </li>
          </ul>
        </div>
      </div>
      <div className="container mx-auto px-4 mt-16 pt-8 border-t border-white/10 text-center text-sm text-muted-foreground">
        <p>&copy; {new Date().getFullYear()} Pemerintah Desa Insight. All Rights Reserved.</p>
      </div>
    </footer>
  );
}

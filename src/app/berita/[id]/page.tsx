
"use client";

import { useFirestore, useDoc, useMemoFirebase } from "@/firebase";
import { doc } from "firebase/firestore";
import { useParams, useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Calendar, ChevronLeft, Share2, User } from "lucide-react";
import Image from "next/image";
import { useToast } from "@/hooks/use-toast";

export default function NewsDetailPage() {
  const { id } = useParams();
  const router = useRouter();
  const db = useFirestore();
  const { toast } = useToast();

  const newsRef = useMemoFirebase(() => {
    if (!db || !id) return null;
    return doc(db, "news_articles", id as string);
  }, [db, id]);

  const { data: article, isLoading } = useDoc(newsRef);

  const handleShare = () => {
    if (typeof window !== 'undefined') {
      navigator.clipboard.writeText(window.location.href);
      toast({
        title: "Tautan Disalin",
        description: "Alamat berita telah disalin ke clipboard Anda.",
      });
    }
  };

  if (isLoading) {
    return (
      <div className="pt-32 pb-20 container mx-auto px-4 text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
        <p className="mt-4 text-muted-foreground">Membuka artikel...</p>
      </div>
    );
  }

  if (!article) {
    return (
      <div className="pt-32 pb-20 container mx-auto px-4 text-center">
        <h2 className="text-2xl font-bold mb-4">Berita Tidak Ditemukan</h2>
        <Button onClick={() => router.push("/berita")} variant="outline" className="rounded-full">
          Kembali ke Daftar Berita
        </Button>
      </div>
    );
  }

  return (
    <div className="pt-24 pb-20">
      <div className="container mx-auto px-4 max-w-4xl">
        <Button 
          variant="ghost" 
          onClick={() => router.back()} 
          className="mb-8 hover:bg-primary/10 hover:text-primary gap-2"
        >
          <ChevronLeft size={18} /> Kembali
        </Button>

        <div className="space-y-6 mb-12">
          <div className="flex items-center gap-4 text-muted-foreground font-medium">
            <span className="bg-primary/10 text-primary px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">Berita Desa</span>
            <span className="flex items-center gap-1.5 text-sm">
              <Calendar size={16} /> 
              {article.createdAt?.toDate ? article.createdAt.toDate().toLocaleDateString("id-ID", { day: 'numeric', month: 'long', year: 'numeric' }) : "Terbaru"}
            </span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold leading-tight text-foreground">
            {article.title}
          </h1>
          <div className="flex items-center justify-between py-6 border-y border-secondary/50">
            <div className="flex items-center gap-3">
              <div className="bg-secondary p-2 rounded-full text-primary">
                <User size={20} />
              </div>
              <div>
                <p className="text-sm font-bold">Admin Desa</p>
                <p className="text-xs text-muted-foreground">Pemerintah Desa Insight</p>
              </div>
            </div>
            <Button variant="outline" size="icon" className="rounded-full" onClick={handleShare}>
              <Share2 size={18} />
            </Button>
          </div>
        </div>

        <div className="relative aspect-video rounded-[2rem] overflow-hidden shadow-2xl mb-12">
          <Image
            src={article.imageUrl || "https://picsum.photos/seed/newsdetail/1200/800"}
            alt={article.title}
            fill
            className="object-cover"
            priority
            data-ai-hint="news image"
          />
        </div>

        <div className="prose prose-lg max-w-none prose-primary">
          <p className="text-xl text-muted-foreground leading-relaxed mb-8 italic border-l-4 border-primary pl-6 py-2 bg-secondary/20">
            {article.summary}
          </p>
          <div className="text-lg text-foreground leading-relaxed whitespace-pre-wrap space-y-4">
            {article.content}
          </div>
        </div>

        <div className="mt-20 pt-12 border-t text-center">
          <h3 className="text-2xl font-bold mb-6">Punya Tanggapan Terkait Berita Ini?</h3>
          <Button asChild size="lg" className="rounded-full px-10 h-14 text-lg">
            <Link href="/kontak">Hubungi Kami</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}

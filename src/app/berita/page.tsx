
"use client";

import { useFirestore, useCollection, useMemoFirebase } from "@/firebase";
import { collection, query, orderBy } from "firebase/firestore";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Calendar, ArrowRight, User, Newspaper } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function NewsListPage() {
  const db = useFirestore();

  const newsQuery = useMemoFirebase(() => {
    if (!db) return null;
    return query(collection(db, "news_articles"), orderBy("createdAt", "desc"));
  }, [db]);

  const { data: news, isLoading } = useCollection(newsQuery);

  return (
    <div className="pt-24 pb-20 bg-secondary/10 min-h-screen">
      <div className="bg-primary py-20 text-white mb-12">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">Berita Desa</h1>
          <p className="text-xl text-primary-foreground/80 max-w-2xl mx-auto">
            Kumpulan informasi, artikel, dan kabar terbaru seputar kegiatan serta pembangunan di Desa Insight.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4">
        {isLoading ? (
          <div className="flex flex-col items-center justify-center py-20 gap-4">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
            <p className="text-muted-foreground">Memuat kabar terbaru...</p>
          </div>
        ) : news && news.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {news.map((item) => (
              <Card key={item.id} className="group overflow-hidden border-none shadow-xl hover:shadow-2xl transition-all duration-300 flex flex-col h-full bg-white rounded-2xl">
                <div className="relative h-56 overflow-hidden">
                  <Image
                    src={item.imageUrl || "https://picsum.photos/seed/news/600/400"}
                    alt={item.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    data-ai-hint="news photo"
                  />
                </div>
                <CardHeader className="p-6">
                  <div className="flex items-center gap-4 text-sm text-muted-foreground mb-3">
                    <span className="flex items-center gap-1">
                      <Calendar size={14} /> 
                      {item.createdAt?.toDate ? item.createdAt.toDate().toLocaleDateString("id-ID", { day: 'numeric', month: 'long', year: 'numeric' }) : "Baru saja"}
                    </span>
                  </div>
                  <CardTitle className="text-xl group-hover:text-primary transition-colors line-clamp-2 leading-snug">
                    {item.title}
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-6 pt-0 flex-grow">
                  <p className="text-muted-foreground line-clamp-3">
                    {item.summary}
                  </p>
                </CardContent>
                <CardFooter className="p-6 pt-0">
                  <Button asChild variant="link" className="p-0 text-primary hover:text-primary/80 h-auto">
                    <Link href={`/berita/${item.id}`} className="gap-2">Baca Selengkapnya <ArrowRight size={16} /></Link>
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-white rounded-3xl shadow-sm border border-dashed border-primary/30">
            <Newspaper size={64} className="mx-auto text-primary/20 mb-4" />
            <h3 className="text-xl font-bold mb-2">Belum Ada Berita</h3>
            <p className="text-muted-foreground">Mohon maaf, saat ini belum ada berita yang dipublikasikan.</p>
          </div>
        )}
      </div>
    </div>
  );
}

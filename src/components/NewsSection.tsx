
"use client";

import { useFirestore, useCollection, useMemoFirebase } from "@/firebase";
import { collection, query, orderBy, limit } from "firebase/firestore";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Calendar, ArrowRight, User, Loader2 } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export function NewsSection() {
  const db = useFirestore();

  const newsQuery = useMemoFirebase(() => {
    if (!db) return null;
    return query(collection(db, "news_articles"), orderBy("createdAt", "desc"), limit(3));
  }, [db]);

  const { data: news, isLoading } = useCollection(newsQuery);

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
          <Button asChild variant="outline" className="rounded-full border-primary text-primary hover:bg-primary hover:text-white group">
            <Link href="/berita" className="gap-2">
              Lihat Semua Berita <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </Button>
        </div>

        {isLoading ? (
          <div className="flex justify-center py-20">
            <Loader2 className="animate-spin text-primary h-12 w-12" />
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
                    data-ai-hint="news article"
                  />
                </div>
                <CardHeader className="p-6">
                  <div className="flex items-center gap-4 text-sm text-muted-foreground mb-3">
                    <span className="flex items-center gap-1">
                      <Calendar size={14} /> 
                      {item.createdAt?.toDate ? item.createdAt.toDate().toLocaleDateString("id-ID") : "Terbaru"}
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
                    <Link href={`/berita/${item.id}`} className="gap-2">
                      Baca Selengkapnya <ArrowRight size={16} />
                    </Link>
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        ) : (
          <div className="text-center py-20 border-2 border-dashed rounded-3xl">
            <p className="text-muted-foreground">Belum ada berita yang diterbitkan.</p>
          </div>
        )}
      </div>
    </section>
  );
}

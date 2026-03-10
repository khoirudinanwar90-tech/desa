
"use client";

import { useFirestore, useCollection, useMemoFirebase } from "@/firebase";
import { collection, query, orderBy } from "firebase/firestore";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Bell, Calendar, Info, Megaphone } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export default function AnnouncementsPage() {
  const db = useFirestore();

  const announcementsQuery = useMemoFirebase(() => {
    if (!db) return null;
    return query(collection(db, "announcements"), orderBy("publishedAt", "desc"));
  }, [db]);

  const { data: announcements, isLoading } = useCollection(announcementsQuery);

  return (
    <div className="pt-24 pb-20 bg-secondary/10 min-h-screen">
      <div className="bg-primary py-20 text-white mb-12">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">Pengumuman Resmi</h1>
          <p className="text-xl text-primary-foreground/80 max-w-2xl mx-auto">
            Informasi penting, surat edaran, dan pemberitahuan resmi dari Pemerintah Desa Insight.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4">
        {isLoading ? (
          <div className="flex flex-col items-center justify-center py-20 gap-4">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
            <p className="text-muted-foreground">Memuat informasi terbaru...</p>
          </div>
        ) : announcements && announcements.length > 0 ? (
          <div className="max-w-4xl mx-auto space-y-6">
            {announcements.map((item) => (
              <Card key={item.id} className="border-none shadow-lg bg-white rounded-2xl overflow-hidden hover:shadow-xl transition-all border-l-8 border-l-primary">
                <CardHeader className="pb-2">
                  <div className="flex justify-between items-start mb-2">
                    <Badge variant="secondary" className="bg-primary/10 text-primary hover:bg-primary/20 gap-1.5 px-3 py-1">
                      <Megaphone size={14} /> Informasi Publik
                    </Badge>
                    <span className="text-sm text-muted-foreground flex items-center gap-1.5">
                      <Calendar size={14} /> 
                      {item.publishedAt?.toDate ? item.publishedAt.toDate().toLocaleDateString("id-ID", { day: 'numeric', month: 'long', year: 'numeric' }) : "Terbaru"}
                    </span>
                  </div>
                  <CardTitle className="text-2xl font-bold text-foreground leading-tight">
                    {item.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="bg-secondary/20 p-4 rounded-xl mb-4 text-sm font-medium text-muted-foreground italic border-l-2 border-primary/30">
                    {item.summary}
                  </div>
                  <p className="text-foreground leading-relaxed whitespace-pre-wrap">
                    {item.content}
                  </p>
                </CardContent>
                <CardFooter className="bg-muted/30 py-3 px-6 text-xs text-muted-foreground flex items-center gap-2">
                  <Info size={14} className="text-primary" />
                  Harap perhatikan tanggal publikasi untuk relevansi informasi.
                </CardFooter>
              </Card>
            ))}
          </div>
        ) : (
          <div className="text-center py-24 bg-white rounded-3xl shadow-sm border border-dashed border-primary/30 max-w-2xl mx-auto">
            <Bell size={64} className="mx-auto text-primary/20 mb-4" />
            <h3 className="text-xl font-bold mb-2">Belum Ada Pengumuman</h3>
            <p className="text-muted-foreground">Saat ini tidak ada pengumuman aktif yang tersedia.</p>
          </div>
        )}
      </div>
    </div>
  );
}

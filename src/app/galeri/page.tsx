
"use client";

import { useFirestore, useCollection, useMemoFirebase } from "@/firebase";
import { collection, query, orderBy } from "firebase/firestore";
import { ImageIcon, Camera } from "lucide-react";
import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";
import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";

export default function GalleryPage() {
  const db = useFirestore();
  const [selectedImage, setSelectedImage] = useState<any>(null);

  const galleryQuery = useMemoFirebase(() => {
    if (!db) return null;
    return query(collection(db, "gallery_images"), orderBy("uploadedAt", "desc"));
  }, [db]);

  const { data: images, isLoading } = useCollection(galleryQuery);

  return (
    <div className="pt-24 pb-20 bg-secondary/10 min-h-screen">
      <div className="bg-primary py-20 text-white mb-12">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">Galeri Desa</h1>
          <p className="text-xl text-primary-foreground/80 max-w-2xl mx-auto">
            Dokumentasi visual berbagai kegiatan, pembangunan, dan keindahan alam di Desa Insight.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4">
        {isLoading ? (
          <div className="flex flex-col items-center justify-center py-20 gap-4">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
            <p className="text-muted-foreground">Membuka album foto...</p>
          </div>
        ) : images && images.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {images.map((img) => (
              <Card 
                key={img.id} 
                className="group border-none shadow-lg overflow-hidden rounded-2xl cursor-pointer hover:shadow-2xl transition-all duration-300"
                onClick={() => setSelectedImage(img)}
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={img.imageUrl}
                    alt={img.caption}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-700"
                    data-ai-hint="gallery photo"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                    <span className="bg-primary/90 text-white text-[10px] w-fit px-2 py-0.5 rounded-full font-bold uppercase mb-2">
                      {img.category || "Kegiatan"}
                    </span>
                    <p className="text-white text-sm font-medium line-clamp-2">{img.caption}</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        ) : (
          <div className="text-center py-24 bg-white rounded-3xl shadow-sm border border-dashed border-primary/30">
            <ImageIcon size={64} className="mx-auto text-primary/20 mb-4" />
            <h3 className="text-xl font-bold mb-2">Belum Ada Foto</h3>
            <p className="text-muted-foreground">Mohon maaf, album foto desa belum tersedia saat ini.</p>
          </div>
        )}
      </div>

      {/* Lightbox Dialog */}
      <Dialog open={!!selectedImage} onOpenChange={() => setSelectedImage(null)}>
        <DialogContent className="max-w-4xl p-0 overflow-hidden bg-black border-none">
          {selectedImage && (
            <div className="relative flex flex-col">
              <div className="relative aspect-video w-full">
                <Image
                  src={selectedImage.imageUrl}
                  alt={selectedImage.caption}
                  fill
                  className="object-contain"
                />
              </div>
              <div className="bg-white p-6">
                <div className="flex items-center gap-2 mb-2">
                  <span className="bg-primary/10 text-primary text-xs px-2 py-0.5 rounded-full font-bold uppercase">
                    {selectedImage.category}
                  </span>
                  <span className="text-xs text-muted-foreground flex items-center gap-1">
                    <Camera size={12} /> Diunggah: {selectedImage.uploadedAt?.toDate ? selectedImage.uploadedAt.toDate().toLocaleDateString("id-ID") : "Terbaru"}
                  </span>
                </div>
                <h3 className="text-xl font-bold text-foreground">{selectedImage.caption}</h3>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}

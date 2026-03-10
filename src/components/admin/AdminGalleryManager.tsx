
"use client";

import { useState, useEffect } from "react";
import { useFirestore } from "@/firebase";
import { 
  collection, 
  getDocs, 
  addDoc, 
  deleteDoc, 
  doc, 
  query, 
  orderBy, 
  serverTimestamp 
} from "firebase/firestore";
import { getStorage, ref, uploadBytes, getDownloadURL } from "firebase/storage";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Plus, Trash2, ImageIcon, Loader2, Camera } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import Image from "next/image";

export function AdminGalleryManager() {
  const db = useFirestore();
  const storage = getStorage();
  const [images, setImages] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const { toast } = useToast();

  const [formData, setFormData] = useState({
    caption: "",
    category: "Kegiatan",
    image: null as File | null
  });

  const fetchImages = async () => {
    if (!db) return;
    setIsLoading(true);
    try {
      const q = query(collection(db, "gallery_images"), orderBy("uploadedAt", "desc"));
      const snapshot = await getDocs(q);
      const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setImages(data);
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchImages();
  }, [db]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!db || !formData.image) {
      toast({ variant: "destructive", title: "Pilih Gambar", description: "Silakan pilih gambar terlebih dahulu." });
      return;
    }

    setIsSubmitting(true);
    try {
      const imageRef = ref(storage, `gallery/${Date.now()}_${formData.image.name}`);
      const uploadResult = await uploadBytes(imageRef, formData.image);
      const imageUrl = await getDownloadURL(uploadResult.ref);

      const imageId = doc(collection(db, "gallery_images")).id;
      await addDoc(collection(db, "gallery_images"), {
        id: imageId,
        imageUrl,
        caption: formData.caption,
        category: formData.category,
        uploadedAt: serverTimestamp(),
        displayOrder: images.length + 1
      });

      toast({ title: "Berhasil", description: "Foto baru telah ditambahkan ke galeri." });
      setIsOpen(false);
      setFormData({ caption: "", category: "Kegiatan", image: null });
      fetchImages();
    } catch (error) {
      toast({ variant: "destructive", title: "Error", description: "Gagal mengunggah foto." });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!db) return;
    if (confirm("Hapus foto ini dari galeri?")) {
      try {
        await deleteDoc(doc(db, "gallery_images", id));
        toast({ title: "Terhapus", description: "Foto telah dihapus." });
        fetchImages();
      } catch (error) {
        toast({ variant: "destructive", title: "Error", description: "Gagal menghapus foto." });
      }
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold flex items-center gap-2">
          <Camera className="text-primary" /> Galeri Foto Desa
        </h2>
        <Dialog open={isOpen} onOpenChange={setIsOpen}>
          <DialogTrigger asChild>
            <Button className="rounded-full gap-2">
              <Plus size={18} /> Unggah Foto
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Tambah Foto Galeri</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4 pt-4">
              <div className="space-y-2">
                <label className="text-sm font-bold">Pilih Gambar</label>
                <Input 
                  type="file" 
                  accept="image/*" 
                  required
                  onChange={(e) => setFormData({ ...formData, image: e.target.files?.[0] || null })} 
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold">Kategori</label>
                <select 
                  className="w-full p-2 border rounded-md"
                  value={formData.category}
                  onChange={(e) => setFormData({...formData, category: e.target.value})}
                >
                  <option value="Kegiatan">Kegiatan</option>
                  <option value="Pembangunan">Pembangunan</option>
                  <option value="Sosial">Sosial</option>
                  <option value="Wisata">Wisata</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold">Keterangan (Caption)</label>
                <Input 
                  required 
                  value={formData.caption} 
                  onChange={(e) => setFormData({ ...formData, caption: e.target.value })} 
                  placeholder="Ceritakan tentang foto ini..."
                />
              </div>
              <Button disabled={isSubmitting} className="w-full h-12 rounded-xl">
                {isSubmitting ? <Loader2 className="animate-spin" /> : "Simpan ke Galeri"}
              </Button>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {isLoading ? (
        <div className="flex justify-center py-12">
          <Loader2 className="animate-spin text-primary h-12 w-12" />
        </div>
      ) : images.length === 0 ? (
        <Card className="border-dashed border-2 py-20 text-center text-muted-foreground">
          <ImageIcon className="mx-auto h-12 w-12 opacity-20 mb-4" />
          <p>Belum ada foto di galeri desa.</p>
        </Card>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {images.map((img) => (
            <div key={img.id} className="group relative aspect-square rounded-xl overflow-hidden shadow-md">
              <Image 
                src={img.imageUrl} 
                alt={img.caption} 
                fill 
                className="object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center p-4 text-center">
                <p className="text-white text-xs font-bold mb-2 line-clamp-2">{img.caption}</p>
                <Button 
                  variant="destructive" 
                  size="icon" 
                  className="rounded-full h-8 w-8"
                  onClick={() => handleDelete(img.id)}
                >
                  <Trash2 size={14} />
                </Button>
              </div>
              <div className="absolute top-2 left-2">
                <span className="bg-primary text-[10px] text-white px-2 py-0.5 rounded-full font-bold uppercase">
                  {img.category}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}


"use client";

import { useState, useEffect } from "react";
import { useFirestore } from "@/firebase";
import { 
  collection, 
  getDocs, 
  addDoc, 
  updateDoc, 
  deleteDoc, 
  doc, 
  query, 
  orderBy, 
  serverTimestamp 
} from "firebase/firestore";
import { getStorage, ref, uploadBytes, getDownloadURL } from "firebase/storage";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Plus, Edit, Trash2, Image as ImageIcon, Loader2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export function AdminNewsManager() {
  const db = useFirestore();
  const storage = getStorage();
  const [news, setNews] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [editId, setEditId] = useState<string | null>(null);
  const { toast } = useToast();

  const [formData, setFormData] = useState({
    title: "",
    content: "",
    summary: "",
    image: null as File | null
  });

  const fetchNews = async () => {
    if (!db) return;
    setIsLoading(true);
    try {
      const q = query(collection(db, "news_articles"), orderBy("createdAt", "desc"));
      const snapshot = await getDocs(q);
      const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setNews(data);
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchNews();
  }, [db]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!db) return;
    setIsSubmitting(true);
    try {
      let imageUrl = "";
      if (formData.image) {
        const imageRef = ref(storage, `news/${Date.now()}_${formData.image.name}`);
        const uploadResult = await uploadBytes(imageRef, formData.image);
        imageUrl = await getDownloadURL(uploadResult.ref);
      }

      const newsId = editId || doc(collection(db, "news_articles")).id;
      const data: any = {
        id: newsId,
        title: formData.title,
        content: formData.content,
        summary: formData.summary || formData.content.substring(0, 150) + "...",
        updatedAt: serverTimestamp(),
      };

      if (imageUrl) data.imageUrl = imageUrl;

      if (editId) {
        await updateDoc(doc(db, "news_articles", editId), data);
        toast({ title: "Berhasil", description: "Berita telah diperbarui." });
      } else {
        data.createdAt = serverTimestamp();
        await addDoc(collection(db, "news_articles"), data);
        toast({ title: "Berhasil", description: "Berita baru telah ditambahkan." });
      }

      setIsOpen(false);
      setFormData({ title: "", content: "", summary: "", image: null });
      setEditId(null);
      fetchNews();
    } catch (error) {
      toast({ variant: "destructive", title: "Error", description: "Gagal menyimpan berita." });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleEdit = (item: any) => {
    setEditId(item.id);
    setFormData({
      title: item.title,
      content: item.content,
      summary: item.summary || "",
      image: null
    });
    setIsOpen(true);
  };

  const handleDelete = async (id: string) => {
    if (!db) return;
    if (confirm("Apakah Anda yakin ingin menghapus berita ini?")) {
      try {
        await deleteDoc(doc(db, "news_articles", id));
        toast({ title: "Terhapus", description: "Berita telah dihapus." });
        fetchNews();
      } catch (error) {
        toast({ variant: "destructive", title: "Error", description: "Gagal menghapus berita." });
      }
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">Manajemen Berita</h2>
        <Dialog open={isOpen} onOpenChange={setIsOpen}>
          <DialogTrigger asChild>
            <Button className="rounded-full gap-2" onClick={() => { setEditId(null); setFormData({ title: "", content: "", summary: "", image: null }); }}>
              <Plus size={18} /> Tambah Berita
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>{editId ? "Edit Berita" : "Tambah Berita Baru"}</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4 pt-4">
              <div className="space-y-2">
                <label className="text-sm font-bold">Judul Berita</label>
                <Input 
                  required 
                  value={formData.title} 
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })} 
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold">Ringkasan (Summary)</label>
                <Textarea 
                  rows={2} 
                  value={formData.summary} 
                  onChange={(e) => setFormData({ ...formData, summary: e.target.value })} 
                  placeholder="Opsional: Ringkasan singkat untuk tampilan kartu"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold">Konten Lengkap</label>
                <Textarea 
                  required 
                  rows={8} 
                  value={formData.content} 
                  onChange={(e) => setFormData({ ...formData, content: e.target.value })} 
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold flex items-center gap-2">
                  <ImageIcon size={16} /> Gambar Utama
                </label>
                <Input 
                  type="file" 
                  accept="image/*" 
                  onChange={(e) => setFormData({ ...formData, image: e.target.files?.[0] || null })} 
                />
              </div>
              <Button disabled={isSubmitting} className="w-full h-12 rounded-xl mt-4">
                {isSubmitting ? <Loader2 className="animate-spin" /> : (editId ? "Simpan Perubahan" : "Publikasikan Berita")}
              </Button>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <Card className="border-none shadow-xl rounded-2xl overflow-hidden bg-white">
        <Table>
          <TableHeader className="bg-muted/50">
            <TableRow>
              <TableHead className="w-[100px]">Gambar</TableHead>
              <TableHead>Judul</TableHead>
              <TableHead>Tanggal</TableHead>
              <TableHead className="text-right">Aksi</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {isLoading ? (
              <TableRow>
                <TableCell colSpan={4} className="text-center py-8">Memuat berita...</TableCell>
              </TableRow>
            ) : news.length === 0 ? (
              <TableRow>
                <TableCell colSpan={4} className="text-center py-8">Belum ada berita.</TableCell>
              </TableRow>
            ) : (
              news.map((item) => (
                <TableRow key={item.id}>
                  <TableCell>
                    <div className="w-16 h-12 bg-muted rounded overflow-hidden relative">
                      {item.imageUrl && (
                        <img src={item.imageUrl} alt={item.title} className="object-cover w-full h-full" />
                      )}
                    </div>
                  </TableCell>
                  <TableCell className="font-medium">{item.title}</TableCell>
                  <TableCell>{item.createdAt?.toDate().toLocaleDateString("id-ID")}</TableCell>
                  <TableCell className="text-right space-x-2">
                    <Button variant="outline" size="icon" onClick={() => handleEdit(item)}>
                      <Edit size={16} />
                    </Button>
                    <Button variant="destructive" size="icon" onClick={() => handleDelete(item.id)}>
                      <Trash2 size={16} />
                    </Button>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </Card>
    </div>
  );
}

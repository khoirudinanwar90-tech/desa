
"use client";

import { useState, useEffect } from "react";
import { db } from "@/lib/firebase";
import { collection, getDocs, addDoc, updateDoc, deleteDoc, doc, query, orderBy, serverTimestamp } from "firebase/firestore";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Plus, Edit, Trash2, Loader2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export function AdminAnnouncementManager() {
  const [announcements, setAnnouncements] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [editId, setEditId] = useState<string | null>(null);
  const { toast } = useToast();

  const [formData, setFormData] = useState({ title: "", content: "" });

  const fetchAnnouncements = async () => {
    setIsLoading(true);
    try {
      const q = query(collection(db, "pengumuman"), orderBy("createdAt", "desc"));
      const snapshot = await getDocs(q);
      const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setAnnouncements(data);
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => { fetchAnnouncements(); }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      if (editId) {
        await updateDoc(doc(db, "pengumuman", editId), { ...formData, updatedAt: serverTimestamp() });
        toast({ title: "Berhasil", description: "Pengumuman diperbarui." });
      } else {
        await addDoc(collection(db, "pengumuman"), { ...formData, createdAt: serverTimestamp() });
        toast({ title: "Berhasil", description: "Pengumuman baru ditambahkan." });
      }
      setIsOpen(false);
      setFormData({ title: "", content: "" });
      setEditId(null);
      fetchAnnouncements();
    } catch (error) {
      toast({ variant: "destructive", title: "Error", description: "Gagal menyimpan." });
    } finally { setIsSubmitting(false); }
  };

  const handleEdit = (item: any) => {
    setEditId(item.id);
    setFormData({ title: item.title, content: item.content });
    setIsOpen(true);
  };

  const handleDelete = async (id: string) => {
    if (confirm("Hapus pengumuman ini?")) {
      try {
        await deleteDoc(doc(db, "pengumuman", id));
        toast({ title: "Terhapus" });
        fetchAnnouncements();
      } catch (error) { toast({ variant: "destructive", title: "Error" }); }
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">Manajemen Pengumuman</h2>
        <Dialog open={isOpen} onOpenChange={setIsOpen}>
          <DialogTrigger asChild>
            <Button className="rounded-full gap-2" onClick={() => { setEditId(null); setFormData({ title: "", content: "" }); }}>
              <Plus size={18} /> Tambah Pengumuman
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader><DialogTitle>{editId ? "Edit" : "Tambah"} Pengumuman</DialogTitle></DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4 pt-4">
              <div className="space-y-2">
                <label className="text-sm font-bold">Judul</label>
                <Input required value={formData.title} onChange={(e) => setFormData({ ...formData, title: e.target.value })} />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold">Konten</label>
                <Textarea required value={formData.content} onChange={(e) => setFormData({ ...formData, content: e.target.value })} rows={5} />
              </div>
              <Button disabled={isSubmitting} className="w-full h-12 rounded-xl">{isSubmitting ? <Loader2 className="animate-spin" /> : "Simpan"}</Button>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <Card className="border-none shadow-xl bg-white overflow-hidden">
        <Table>
          <TableHeader className="bg-muted/50">
            <TableRow>
              <TableHead>Judul</TableHead>
              <TableHead>Tanggal</TableHead>
              <TableHead className="text-right">Aksi</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {announcements.map((item) => (
              <TableRow key={item.id}>
                <TableCell className="font-medium">{item.title}</TableCell>
                <TableCell>{item.createdAt?.toDate().toLocaleDateString("id-ID")}</TableCell>
                <TableCell className="text-right space-x-2">
                  <Button variant="outline" size="icon" onClick={() => handleEdit(item)}><Edit size={16} /></Button>
                  <Button variant="destructive" size="icon" onClick={() => handleDelete(item.id)}><Trash2 size={16} /></Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>
    </div>
  );
}

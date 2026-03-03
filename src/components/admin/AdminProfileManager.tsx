
"use client";

import { useState, useEffect } from "react";
import { useFirestore, useDoc, useMemoFirebase } from "@/firebase";
import { doc, setDoc, serverTimestamp } from "firebase/firestore";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Loader2, Save, MapPin, Phone, Mail, Landmark } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export function AdminProfileManager() {
  const db = useFirestore();
  const { toast } = useToast();
  const [isSaving, setIsSaving] = useState(false);

  const profileRef = useMemoFirebase(() => {
    if (!db) return null;
    return doc(db, "village_profile", "main");
  }, [db]);

  const { data: profile, isLoading } = useDoc(profileRef);

  const [formData, setFormData] = useState({
    villageName: "",
    shortDescription: "",
    longDescription: "",
    vision: "",
    mission: "",
    address: "",
    phoneNumber: "",
    email: ""
  });

  useEffect(() => {
    if (profile) {
      setFormData({
        villageName: profile.villageName || "",
        shortDescription: profile.shortDescription || "",
        longDescription: profile.longDescription || "",
        vision: profile.vision || "",
        mission: profile.mission || "",
        address: profile.address || "",
        phoneNumber: profile.phoneNumber || "",
        email: profile.email || ""
      });
    }
  }, [profile]);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!db) return;
    setIsSaving(true);
    try {
      await setDoc(doc(db, "village_profile", "main"), {
        ...formData,
        id: "main",
        heroBannerImageUrls: profile?.heroBannerImageUrls || [],
        updatedAt: serverTimestamp()
      }, { merge: true });
      toast({ title: "Profil Tersimpan", description: "Informasi desa telah diperbarui." });
    } catch (error) {
      toast({ variant: "destructive", title: "Error", description: "Gagal menyimpan profil." });
    } finally {
      setIsSaving(false);
    }
  };

  if (isLoading) return <div className="text-center py-12">Memuat profil desa...</div>;

  return (
    <div className="space-y-8">
      <h2 className="text-2xl font-bold flex items-center gap-2">
        <Landmark className="text-primary" /> Informasi Umum Desa
      </h2>

      <form onSubmit={handleSave} className="grid lg:grid-cols-2 gap-8">
        <Card className="border-none shadow-xl bg-white rounded-2xl overflow-hidden">
          <CardHeader className="bg-primary/5">
            <CardTitle className="text-lg">Informasi Dasar</CardTitle>
          </CardHeader>
          <CardContent className="p-6 space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-bold">Nama Desa</label>
              <Input 
                required 
                value={formData.villageName} 
                onChange={(e) => setFormData({...formData, villageName: e.target.value})}
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold">Deskripsi Singkat (Hero)</label>
              <Textarea 
                required 
                rows={3}
                value={formData.shortDescription} 
                onChange={(e) => setFormData({...formData, shortDescription: e.target.value})}
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold">Profil Lengkap</label>
              <Textarea 
                required 
                rows={6}
                value={formData.longDescription} 
                onChange={(e) => setFormData({...formData, longDescription: e.target.value})}
              />
            </div>
          </CardContent>
        </Card>

        <Card className="border-none shadow-xl bg-white rounded-2xl overflow-hidden">
          <CardHeader className="bg-primary/5">
            <CardTitle className="text-lg">Visi & Misi</CardTitle>
          </CardHeader>
          <CardContent className="p-6 space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-bold">Visi</label>
              <Textarea 
                required 
                rows={3}
                value={formData.vision} 
                onChange={(e) => setFormData({...formData, vision: e.target.value})}
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold">Misi</label>
              <Textarea 
                required 
                rows={6}
                value={formData.mission} 
                onChange={(e) => setFormData({...formData, mission: e.target.value})}
                placeholder="Gunakan baris baru untuk setiap poin misi"
              />
            </div>
          </CardContent>
        </Card>

        <Card className="border-none shadow-xl bg-white rounded-2xl overflow-hidden lg:col-span-2">
          <CardHeader className="bg-primary/5">
            <CardTitle className="text-lg">Detail Kontak & Alamat</CardTitle>
          </CardHeader>
          <CardContent className="p-6">
            <div className="grid md:grid-cols-3 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-bold flex items-center gap-2">
                  <MapPin size={16} /> Alamat Kantor
                </label>
                <Input 
                  required 
                  value={formData.address} 
                  onChange={(e) => setFormData({...formData, address: e.target.value})}
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold flex items-center gap-2">
                  <Phone size={16} /> No. Telepon
                </label>
                <Input 
                  required 
                  value={formData.phoneNumber} 
                  onChange={(e) => setFormData({...formData, phoneNumber: e.target.value})}
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold flex items-center gap-2">
                  <Mail size={16} /> Email Resmi
                </label>
                <Input 
                  required 
                  type="email"
                  value={formData.email} 
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                />
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="lg:col-span-2 flex justify-end">
          <Button disabled={isSaving} size="lg" className="rounded-full px-12 h-14 text-lg gap-2">
            {isSaving ? <Loader2 className="animate-spin" /> : <Save size={20} />}
            Simpan Perubahan Profil
          </Button>
        </div>
      </form>
    </div>
  );
}

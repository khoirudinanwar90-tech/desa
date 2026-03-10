
"use client";

import { useState, useEffect } from "react";
import { useFirestore, useCollection, useMemoFirebase } from "@/firebase";
import { collection, query, orderBy, limit, doc, setDoc, serverTimestamp } from "firebase/firestore";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Loader2, Save, TrendingUp } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export function AdminPopulationManager() {
  const db = useFirestore();
  const { toast } = useToast();
  const [isSaving, setIsSaving] = useState(false);

  const statsQuery = useMemoFirebase(() => {
    if (!db) return null;
    return query(collection(db, "population_statistics"), orderBy("year", "desc"), limit(1));
  }, [db]);

  const { data: statsList, isLoading } = useCollection(statsQuery);
  const currentStats = statsList?.[0];

  const [formData, setFormData] = useState({
    year: new Date().getFullYear(),
    totalPopulation: 0,
    malePopulation: 0,
    femalePopulation: 0,
    familiesCount: 0
  });

  useEffect(() => {
    if (currentStats) {
      setFormData({
        year: currentStats.year || new Date().getFullYear(),
        totalPopulation: currentStats.totalPopulation || 0,
        malePopulation: currentStats.malePopulation || 0,
        femalePopulation: currentStats.femalePopulation || 0,
        familiesCount: currentStats.familiesCount || 0
      });
    }
  }, [currentStats]);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!db) return;
    setIsSaving(true);
    try {
      const docId = formData.year.toString();
      await setDoc(doc(db, "population_statistics", docId), {
        ...formData,
        id: docId,
        updatedAt: serverTimestamp()
      }, { merge: true });
      
      toast({
        title: "Statistik Disimpan",
        description: `Data penduduk tahun ${formData.year} berhasil diperbarui.`
      });
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Gagal Menyimpan",
        description: "Terjadi kesalahan saat menyimpan data statistik."
      });
    } finally {
      setIsSaving(false);
    }
  };

  if (isLoading) return <div className="text-center py-12">Memuat data kependudukan...</div>;

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <TrendingUp className="text-primary" size={24} />
        <h2 className="text-2xl font-bold">Statistik Kependudukan</h2>
      </div>

      <form onSubmit={handleSave} className="space-y-8">
        <Card className="border-none shadow-xl bg-white rounded-2xl overflow-hidden">
          <CardHeader className="bg-primary/5">
            <CardTitle className="text-lg">Data Agregat Tahunan</CardTitle>
          </CardHeader>
          <CardContent className="p-8">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              <div className="space-y-2">
                <Label htmlFor="year">Tahun Data</Label>
                <Input 
                  id="year" 
                  type="number" 
                  required 
                  value={formData.year} 
                  onChange={(e) => setFormData({...formData, year: parseInt(e.target.value)})}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="total">Total Penduduk</Label>
                <Input 
                  id="total" 
                  type="number" 
                  required 
                  value={formData.totalPopulation} 
                  onChange={(e) => setFormData({...formData, totalPopulation: parseInt(e.target.value)})}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="kk">Jumlah Kepala Keluarga (KK)</Label>
                <Input 
                  id="kk" 
                  type="number" 
                  required 
                  value={formData.familiesCount} 
                  onChange={(e) => setFormData({...formData, familiesCount: parseInt(e.target.value)})}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="male">Laki-laki</Label>
                <Input 
                  id="male" 
                  type="number" 
                  required 
                  value={formData.malePopulation} 
                  onChange={(e) => setFormData({...formData, malePopulation: parseInt(e.target.value)})}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="female">Perempuan</Label>
                <Input 
                  id="female" 
                  type="number" 
                  required 
                  value={formData.femalePopulation} 
                  onChange={(e) => setFormData({...formData, femalePopulation: parseInt(e.target.value)})}
                />
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="flex justify-end">
          <Button disabled={isSaving} size="lg" className="rounded-full px-12 h-14 text-lg gap-2 shadow-lg">
            {isSaving ? <Loader2 className="animate-spin" /> : <Save size={20} />}
            Simpan Statistik Penduduk
          </Button>
        </div>
      </form>

      <div className="bg-secondary/30 p-6 rounded-2xl border flex items-start gap-4">
        <TrendingUp className="text-primary mt-1 shrink-0" size={20} />
        <div className="text-sm">
          <p className="font-bold mb-1">Tips Manajemen Data</p>
          <p className="text-muted-foreground">
            Data kependudukan di sini adalah data ringkasan untuk publikasi grafik di halaman depan. 
            Pastikan total penduduk sesuai dengan penjumlahan laki-laki dan perempuan untuk akurasi diagram.
          </p>
        </div>
      </div>
    </div>
  );
}

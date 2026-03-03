
"use client";

import { useState } from "react";
import { Mail, Phone, MapPin, Send, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { db } from "@/lib/firebase";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";

export default function ContactPage() {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      await addDoc(collection(db, "pesan_kontak"), {
        ...formData,
        timestamp: serverTimestamp()
      });

      toast({
        title: "Pesan Terkirim",
        description: "Terima kasih telah menghubungi kami. Pesan Anda akan segera kami proses."
      });

      setFormData({ name: "", email: "", subject: "", message: "" });
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Gagal Mengirim Pesan",
        description: "Terjadi kesalahan saat mencoba mengirim pesan. Silakan coba lagi nanti."
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  return (
    <div className="pt-24 pb-20">
      <div className="bg-primary py-20 text-white mb-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">Hubungi Kami</h1>
          <p className="text-xl text-primary-foreground/80 max-w-2xl mx-auto">
            Sampaikan saran, keluhan, atau pertanyaan Anda kepada pemerintah desa kami.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-3 gap-12">
          <div className="lg:col-span-1 space-y-8">
            <h2 className="text-3xl font-bold mb-6">Informasi Kontak</h2>
            
            <Card className="border-none shadow-lg bg-white overflow-hidden group hover:-translate-y-1 transition-transform">
              <CardContent className="p-8 flex items-start gap-6">
                <div className="bg-primary/10 p-4 rounded-2xl group-hover:bg-primary group-hover:text-white transition-colors">
                  <MapPin size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-2">Alamat</h3>
                  <p className="text-muted-foreground">Jl. Raya Desa No. 1, Kecamatan Makmur, Kab. Sejahtera, 12345</p>
                </div>
              </CardContent>
            </Card>

            <Card className="border-none shadow-lg bg-white overflow-hidden group hover:-translate-y-1 transition-transform">
              <CardContent className="p-8 flex items-start gap-6">
                <div className="bg-primary/10 p-4 rounded-2xl group-hover:bg-primary group-hover:text-white transition-colors">
                  <Phone size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-2">Telepon</h3>
                  <p className="text-muted-foreground">+62 812 3456 7890</p>
                </div>
              </CardContent>
            </Card>

            <Card className="border-none shadow-lg bg-white overflow-hidden group hover:-translate-y-1 transition-transform">
              <CardContent className="p-8 flex items-start gap-6">
                <div className="bg-primary/10 p-4 rounded-2xl group-hover:bg-primary group-hover:text-white transition-colors">
                  <Mail size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-2">Email</h3>
                  <p className="text-muted-foreground">info@desainsight.gov.id</p>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="lg:col-span-2">
            <Card className="border-none shadow-2xl p-8 bg-white rounded-2xl">
              <h2 className="text-3xl font-bold mb-8">Kirim Pesan</h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold">Nama Lengkap</label>
                    <Input 
                      required
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Masukkan nama Anda" 
                      className="rounded-xl h-12" 
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold">Alamat Email</label>
                    <Input 
                      required
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="email@contoh.com" 
                      className="rounded-xl h-12" 
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold">Subjek</label>
                  <Input 
                    required
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="Apa topik pembicaraan Anda?" 
                    className="rounded-xl h-12" 
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold">Pesan</label>
                  <Textarea 
                    required
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tuliskan pesan Anda di sini..." 
                    className="min-h-[200px] rounded-xl" 
                  />
                </div>
                <Button 
                  disabled={isSubmitting}
                  type="submit" 
                  className="w-full md:w-auto px-10 py-6 rounded-full text-lg gap-2"
                >
                  {isSubmitting ? <Loader2 className="animate-spin" /> : <Send size={20} />}
                  Kirim Pesan Sekarang
                </Button>
              </form>
            </Card>
          </div>
        </div>
      </div>

      {/* Map Placeholder */}
      <div className="mt-24 container mx-auto px-4">
        <div className="rounded-3xl overflow-hidden shadow-xl h-[450px] bg-muted flex items-center justify-center relative border-4 border-white">
          <MapPin size={48} className="text-primary opacity-20" />
          <span className="absolute inset-0 flex items-center justify-center font-bold text-muted-foreground">Peta Lokasi Desa (Google Maps Integration)</span>
        </div>
      </div>
    </div>
  );
}

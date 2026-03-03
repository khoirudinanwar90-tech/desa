
"use client";

import { useState } from "react";
import { aiCreatorAssistant } from "@/ai/flows/ai-creator-assistant";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Sparkles, Copy, Loader2, Info } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export function AIAssistantTool() {
  const [inputText, setInputText] = useState("");
  const [result, setResult] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const { toast } = useToast();

  const handleGenerate = async (type: 'summary' | 'announcement') => {
    if (!inputText) {
      toast({ variant: "destructive", title: "Input Kosong", description: "Silakan masukkan teks terlebih dahulu." });
      return;
    }

    setIsGenerating(true);
    try {
      const output = await aiCreatorAssistant({
        contentType: type,
        articleText: type === 'summary' ? inputText : undefined,
        announcementPoints: type === 'announcement' ? inputText : undefined
      });
      setResult(output.draftedContent);
    } catch (error) {
      toast({ variant: "destructive", title: "Error", description: "Gagal menghasilkan konten AI." });
    } finally {
      setIsGenerating(false);
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(result);
    toast({ title: "Teks Disalin", description: "Konten telah disalin ke clipboard." });
  };

  return (
    <div className="grid lg:grid-cols-2 gap-8">
      <Card className="border-none shadow-xl bg-white rounded-2xl overflow-hidden">
        <CardHeader className="bg-primary/5">
          <CardTitle className="flex items-center gap-2">
            <Sparkles size={20} className="text-primary" /> Input Konten
          </CardTitle>
        </CardHeader>
        <CardContent className="p-6 space-y-4">
          <Tabs defaultValue="summary">
            <TabsList className="grid w-full grid-cols-2 mb-6">
              <TabsTrigger value="summary">Ringkasan Berita</TabsTrigger>
              <TabsTrigger value="announcement">Draf Pengumuman</TabsTrigger>
            </TabsList>
            
            <TabsContent value="summary" className="space-y-4">
              <p className="text-sm text-muted-foreground flex items-start gap-2 bg-secondary/30 p-3 rounded-lg">
                <Info size={16} className="mt-0.5 shrink-0" />
                Tempelkan teks artikel berita yang panjang di bawah ini untuk mendapatkan ringkasan singkat 3-4 kalimat.
              </p>
              <Textarea 
                placeholder="Masukkan teks artikel lengkap di sini..." 
                className="min-h-[300px] rounded-xl"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
              />
              <Button 
                onClick={() => handleGenerate('summary')} 
                disabled={isGenerating}
                className="w-full h-12 rounded-xl gap-2"
              >
                {isGenerating ? <Loader2 className="animate-spin" /> : <Sparkles size={18} />}
                Buat Ringkasan Berita
              </Button>
            </TabsContent>

            <TabsContent value="announcement" className="space-y-4">
              <p className="text-sm text-muted-foreground flex items-start gap-2 bg-secondary/30 p-3 rounded-lg">
                <Info size={16} className="mt-0.5 shrink-0" />
                Masukkan poin-poin penting pengumuman untuk dibuatkan naskah resmi yang formal.
              </p>
              <Textarea 
                placeholder="Contoh: Panen raya besok jam 8 pagi di balai desa, wajib bawa alat sendiri..." 
                className="min-h-[300px] rounded-xl"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
              />
              <Button 
                onClick={() => handleGenerate('announcement')} 
                disabled={isGenerating}
                className="w-full h-12 rounded-xl gap-2"
              >
                {isGenerating ? <Loader2 className="animate-spin" /> : <Sparkles size={18} />}
                Draf Teks Pengumuman
              </Button>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>

      <Card className="border-none shadow-xl bg-white rounded-2xl overflow-hidden flex flex-col">
        <CardHeader className="bg-primary/5">
          <CardTitle className="flex items-center justify-between">
            Hasil AI
            {result && (
              <Button variant="ghost" size="sm" onClick={handleCopy} className="gap-2">
                <Copy size={16} /> Salin
              </Button>
            )}
          </CardTitle>
        </CardHeader>
        <CardContent className="p-6 flex-grow flex flex-col">
          {isGenerating ? (
            <div className="flex-grow flex flex-col items-center justify-center text-muted-foreground space-y-4">
              <Loader2 className="h-12 w-12 animate-spin text-primary" />
              <p className="animate-pulse">Menghasilkan konten cerdas untuk Anda...</p>
            </div>
          ) : result ? (
            <div className="bg-secondary/20 p-6 rounded-xl border flex-grow whitespace-pre-wrap leading-relaxed">
              {result}
            </div>
          ) : (
            <div className="flex-grow flex flex-col items-center justify-center text-center text-muted-foreground p-12 border-2 border-dashed rounded-xl">
              <Sparkles size={48} className="opacity-10 mb-4" />
              <p>Belum ada hasil. Masukkan teks dan klik tombol generate untuk memulai asisten AI Anda.</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}


"use client";

import { useState, useEffect } from "react";
import { db } from "@/lib/firebase";
import { collection, getDocs, deleteDoc, doc, query, orderBy } from "firebase/firestore";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Mail, User, Calendar, Trash2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export function AdminMessagesManager() {
  const [messages, setMessages] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const { toast } = useToast();

  const fetchMessages = async () => {
    setIsLoading(true);
    try {
      const q = query(collection(db, "pesan_kontak"), orderBy("timestamp", "desc"));
      const snapshot = await getDocs(q);
      setMessages(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => { fetchMessages(); }, []);

  const handleDelete = async (id: string) => {
    if (confirm("Hapus pesan ini?")) {
      try {
        await deleteDoc(doc(db, "pesan_kontak", id));
        toast({ title: "Terhapus" });
        fetchMessages();
      } catch (error) { toast({ variant: "destructive", title: "Error" }); }
    }
  };

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold">Pesan Masuk</h2>
      <div className="grid gap-6">
        {messages.length === 0 ? (
          <p className="text-center py-12 text-muted-foreground">Tidak ada pesan masuk.</p>
        ) : (
          messages.map((msg) => (
            <Card key={msg.id} className="border-none shadow-lg overflow-hidden">
              <CardHeader className="bg-muted/30 pb-4">
                <div className="flex justify-between items-start">
                  <div className="space-y-1">
                    <CardTitle className="text-lg flex items-center gap-2">
                      <User size={18} className="text-primary" /> {msg.name}
                    </CardTitle>
                    <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                      <span className="flex items-center gap-1"><Mail size={14} /> {msg.email}</span>
                      <span className="flex items-center gap-1"><Calendar size={14} /> {msg.timestamp?.toDate().toLocaleString("id-ID")}</span>
                    </div>
                  </div>
                  <Button variant="ghost" size="icon" onClick={() => handleDelete(msg.id)} className="text-destructive hover:bg-destructive/10">
                    <Trash2 size={20} />
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="pt-4">
                <p className="font-bold mb-2">Subjek: {msg.subject}</p>
                <p className="text-muted-foreground whitespace-pre-wrap">{msg.message}</p>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  );
}

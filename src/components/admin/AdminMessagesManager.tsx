
"use client";

import { useState, useEffect } from "react";
import { useFirestore } from "@/firebase";
import { collection, getDocs, deleteDoc, doc, query, orderBy, updateDoc } from "firebase/firestore";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Mail, User, Calendar, Trash2, CheckCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export function AdminMessagesManager() {
  const db = useFirestore();
  const [messages, setMessages] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const { toast } = useToast();

  const fetchMessages = async () => {
    if (!db) return;
    setIsLoading(true);
    try {
      const q = query(collection(db, "contact_messages"), orderBy("sentAt", "desc"));
      const snapshot = await getDocs(q);
      setMessages(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => { fetchMessages(); }, [db]);

  const handleMarkAsRead = async (id: string) => {
    if (!db) return;
    try {
      await updateDoc(doc(db, "contact_messages", id), { isRead: true });
      fetchMessages();
    } catch (error) {
      toast({ variant: "destructive", title: "Gagal memperbarui status." });
    }
  };

  const handleDelete = async (id: string) => {
    if (!db) return;
    if (confirm("Hapus pesan ini?")) {
      try {
        await deleteDoc(doc(db, "contact_messages", id));
        toast({ title: "Terhapus" });
        fetchMessages();
      } catch (error) { toast({ variant: "destructive", title: "Error" }); }
    }
  };

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold">Pesan Masuk (Kontak)</h2>
      <div className="grid gap-6">
        {isLoading ? (
          <p className="text-center py-12">Memuat pesan...</p>
        ) : messages.length === 0 ? (
          <p className="text-center py-12 text-muted-foreground">Tidak ada pesan masuk.</p>
        ) : (
          messages.map((msg) => (
            <Card key={msg.id} className={`border-none shadow-lg overflow-hidden ${!msg.isRead ? 'ring-2 ring-primary/20' : ''}`}>
              <CardHeader className="bg-muted/30 pb-4">
                <div className="flex justify-between items-start">
                  <div className="space-y-1">
                    <CardTitle className="text-lg flex items-center gap-2">
                      <User size={18} className="text-primary" /> {msg.senderName}
                      {!msg.isRead && <Badge className="ml-2">Baru</Badge>}
                    </CardTitle>
                    <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                      <span className="flex items-center gap-1"><Mail size={14} /> {msg.senderEmail}</span>
                      <span className="flex items-center gap-1"><Calendar size={14} /> {msg.sentAt?.toDate().toLocaleString("id-ID")}</span>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    {!msg.isRead && (
                      <Button variant="outline" size="icon" onClick={() => handleMarkAsRead(msg.id)} title="Tandai Sudah Dibaca">
                        <CheckCircle size={18} className="text-green-600" />
                      </Button>
                    )}
                    <Button variant="ghost" size="icon" onClick={() => handleDelete(msg.id)} className="text-destructive hover:bg-destructive/10">
                      <Trash2 size={20} />
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="pt-4">
                <p className="font-bold mb-2">Subjek: {msg.subject}</p>
                <p className="text-muted-foreground whitespace-pre-wrap">{msg.messageContent}</p>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  );
}

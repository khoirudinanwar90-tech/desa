
"use client";

import { useState, useEffect } from "react";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { useAuth } from "@/firebase";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { LayoutDashboard, Newspaper, Bell, MessageSquare, LogOut, Sparkles, UserCircle, Users, Image as ImageIcon } from "lucide-react";
import { AdminNewsManager } from "@/components/admin/AdminNewsManager";
import { AdminAnnouncementManager } from "@/components/admin/AdminAnnouncementManager";
import { AdminMessagesManager } from "@/components/admin/AdminMessagesManager";
import { AdminProfileManager } from "@/components/admin/AdminProfileManager";
import { AdminPopulationManager } from "@/components/admin/AdminPopulationManager";
import { AdminGalleryManager } from "@/components/admin/AdminGalleryManager";
import { AIAssistantTool } from "@/components/admin/AIAssistantTool";

export default function AdminDashboard() {
  const [user, setUser] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();
  const auth = useAuth();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      if (!currentUser) {
        router.push("/admin/login");
      } else {
        setUser(currentUser);
        setIsLoading(false);
      }
    });
    return () => unsubscribe();
  }, [auth, router]);

  const handleLogout = async () => {
    await signOut(auth);
    router.push("/admin/login");
  };

  if (isLoading) return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
    </div>
  );

  return (
    <div className="min-h-screen bg-secondary/30 pt-20">
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold flex items-center gap-3">
              <LayoutDashboard className="text-primary" /> Dashboard Admin
            </h1>
            <p className="text-muted-foreground">Halo, {user?.email}. Kelola website Desa Insight Anda di sini.</p>
          </div>
          <Button variant="destructive" onClick={handleLogout} className="rounded-full gap-2">
            <LogOut size={18} /> Keluar
          </Button>
        </div>

        <Tabs defaultValue="news" className="space-y-8">
          <TabsList className="bg-white p-1 rounded-2xl shadow-sm border h-14 w-full md:w-auto overflow-x-auto justify-start md:justify-center">
            <TabsTrigger value="profile" className="rounded-xl px-6 h-11 gap-2 data-[state=active]:bg-primary data-[state=active]:text-white">
              <UserCircle size={18} /> Profil
            </TabsTrigger>
            <TabsTrigger value="population" className="rounded-xl px-6 h-11 gap-2 data-[state=active]:bg-primary data-[state=active]:text-white">
              <Users size={18} /> Penduduk
            </TabsTrigger>
            <TabsTrigger value="news" className="rounded-xl px-6 h-11 gap-2 data-[state=active]:bg-primary data-[state=active]:text-white">
              <Newspaper size={18} /> Berita
            </TabsTrigger>
            <TabsTrigger value="announcements" className="rounded-xl px-6 h-11 gap-2 data-[state=active]:bg-primary data-[state=active]:text-white">
              <Bell size={18} /> Pengumuman
            </TabsTrigger>
            <TabsTrigger value="gallery" className="rounded-xl px-6 h-11 gap-2 data-[state=active]:bg-primary data-[state=active]:text-white">
              <ImageIcon size={18} /> Galeri
            </TabsTrigger>
            <TabsTrigger value="messages" className="rounded-xl px-6 h-11 gap-2 data-[state=active]:bg-primary data-[state=active]:text-white">
              <MessageSquare size={18} /> Pesan
            </TabsTrigger>
            <TabsTrigger value="ai-assistant" className="rounded-xl px-6 h-11 gap-2 data-[state=active]:bg-primary data-[state=active]:text-white">
              <Sparkles size={18} /> AI
            </TabsTrigger>
          </TabsList>

          <TabsContent value="profile" className="mt-0">
            <AdminProfileManager />
          </TabsContent>

          <TabsContent value="population" className="mt-0">
            <AdminPopulationManager />
          </TabsContent>

          <TabsContent value="news" className="mt-0">
            <AdminNewsManager />
          </TabsContent>

          <TabsContent value="announcements" className="mt-0">
            <AdminAnnouncementManager />
          </TabsContent>

          <TabsContent value="gallery" className="mt-0">
            <AdminGalleryManager />
          </TabsContent>

          <TabsContent value="messages" className="mt-0">
            <AdminMessagesManager />
          </TabsContent>

          <TabsContent value="ai-assistant" className="mt-0">
            <AIAssistantTool />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}

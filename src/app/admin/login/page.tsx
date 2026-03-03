
"use client";

import { useState, useEffect } from "react";
import { signInWithEmailAndPassword, onAuthStateChanged } from "firebase/auth";
import { auth } from "@/lib/firebase";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Leaf, Lock, Mail, Loader2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function AdminLoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();
  const { toast } = useToast();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        router.push("/admin/dashboard");
      }
    });
    return () => unsubscribe();
  }, [router]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      await signInWithEmailAndPassword(auth, email, password);
      toast({
        title: "Login Berhasil",
        description: "Selamat datang di Dashboard Admin."
      });
      router.push("/admin/dashboard");
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Login Gagal",
        description: "Email atau password yang Anda masukkan salah."
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-secondary p-4">
      <Card className="w-full max-w-md border-none shadow-2xl rounded-2xl overflow-hidden">
        <div className="bg-primary p-8 text-center flex flex-col items-center">
          <div className="bg-white p-3 rounded-2xl shadow-lg mb-4">
            <Leaf className="text-primary h-8 w-8" />
          </div>
          <h1 className="text-white text-2xl font-bold">Desa Insight Admin</h1>
          <p className="text-primary-foreground/70 text-sm">Kelola konten website Anda</p>
        </div>
        <CardHeader className="pt-8 text-center">
          <CardTitle>Masuk Ke Akun</CardTitle>
          <CardDescription>Masukkan kredensial Anda untuk mengakses dashboard.</CardDescription>
        </CardHeader>
        <CardContent className="pb-8">
          <form onSubmit={handleLogin} className="space-y-6">
            <div className="space-y-2">
              <label className="text-sm font-bold flex items-center gap-2">
                <Mail size={16} /> Email
              </label>
              <Input
                type="email"
                placeholder="admin@desa.id"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="rounded-xl h-12"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold flex items-center gap-2">
                <Lock size={16} /> Kata Sandi
              </label>
              <Input
                type="password"
                placeholder="••••••••"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="rounded-xl h-12"
              />
            </div>
            <Button
              disabled={isLoading}
              type="submit"
              className="w-full py-6 rounded-xl text-lg gap-2"
            >
              {isLoading ? <Loader2 className="animate-spin" /> : null}
              Masuk Sekarang
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}


"use client";

import { useFirestore, useCollection, useMemoFirebase } from "@/firebase";
import { collection, query, orderBy, limit } from "firebase/firestore";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Users, User, UserCheck, Home, PieChart as PieIcon, BarChart3 } from "lucide-react";
import { 
  PieChart, Pie, Cell, ResponsiveContainer, Tooltip as RechartsTooltip, 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Legend
} from "recharts";
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";

export default function PopulationPage() {
  const db = useFirestore();

  const statsQuery = useMemoFirebase(() => {
    if (!db) return null;
    return query(collection(db, "population_statistics"), orderBy("year", "desc"), limit(1));
  }, [db]);

  const { data: statsList, isLoading } = useCollection(statsQuery);
  const stats = statsList?.[0];

  if (isLoading) {
    return (
      <div className="pt-32 pb-20 container mx-auto px-4 text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
        <p className="mt-4 text-muted-foreground">Memuat data statistik...</p>
      </div>
    );
  }

  const genderData = [
    { name: "Laki-laki", value: stats?.malePopulation || 0, fill: "hsl(var(--chart-1))" },
    { name: "Perempuan", value: stats?.femalePopulation || 0, fill: "hsl(var(--chart-2))" },
  ];

  // Dummy breakdowns for visualization if subcollections are empty
  const ageData = [
    { range: "0-14", count: Math.floor((stats?.totalPopulation || 100) * 0.2) },
    { range: "15-64", count: Math.floor((stats?.totalPopulation || 100) * 0.7) },
    { range: "65+", count: Math.floor((stats?.totalPopulation || 100) * 0.1) },
  ];

  return (
    <div className="pt-24 pb-20 bg-secondary/10 min-h-screen">
      <div className="bg-primary py-20 text-white mb-12">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">Data Penduduk</h1>
          <p className="text-xl text-primary-foreground/80 max-w-2xl mx-auto">
            Transparansi data demografi Desa Insight tahun {stats?.year || new Date().getFullYear()}.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 space-y-12">
        {/* Summary Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="border-none shadow-lg bg-white overflow-hidden">
            <CardContent className="p-6 flex items-center gap-4">
              <div className="bg-primary/10 p-4 rounded-2xl text-primary">
                <Users size={28} />
              </div>
              <div>
                <p className="text-sm text-muted-foreground font-medium uppercase">Total Penduduk</p>
                <h3 className="text-3xl font-bold">{(stats?.totalPopulation || 0).toLocaleString()}</h3>
              </div>
            </CardContent>
          </Card>

          <Card className="border-none shadow-lg bg-white overflow-hidden">
            <CardContent className="p-6 flex items-center gap-4">
              <div className="bg-blue-500/10 p-4 rounded-2xl text-blue-600">
                <User size={28} />
              </div>
              <div>
                <p className="text-sm text-muted-foreground font-medium uppercase">Laki-laki</p>
                <h3 className="text-3xl font-bold">{(stats?.malePopulation || 0).toLocaleString()}</h3>
              </div>
            </CardContent>
          </Card>

          <Card className="border-none shadow-lg bg-white overflow-hidden">
            <CardContent className="p-6 flex items-center gap-4">
              <div className="bg-pink-500/10 p-4 rounded-2xl text-pink-600">
                <UserCheck size={28} />
              </div>
              <div>
                <p className="text-sm text-muted-foreground font-medium uppercase">Perempuan</p>
                <h3 className="text-3xl font-bold">{(stats?.femalePopulation || 0).toLocaleString()}</h3>
              </div>
            </CardContent>
          </Card>

          <Card className="border-none shadow-lg bg-white overflow-hidden">
            <CardContent className="p-6 flex items-center gap-4">
              <div className="bg-orange-500/10 p-4 rounded-2xl text-orange-600">
                <Home size={28} />
              </div>
              <div>
                <p className="text-sm text-muted-foreground font-medium uppercase">Keluarga (KK)</p>
                <h3 className="text-3xl font-bold">{(stats?.familiesCount || 0).toLocaleString()}</h3>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Charts Section */}
        <div className="grid lg:grid-cols-2 gap-8">
          <Card className="border-none shadow-xl bg-white rounded-3xl overflow-hidden">
            <CardHeader className="bg-muted/30">
              <CardTitle className="flex items-center gap-2">
                <PieIcon size={20} className="text-primary" /> Perbandingan Jenis Kelamin
              </CardTitle>
              <CardDescription>Persentase penduduk berdasarkan jenis kelamin.</CardDescription>
            </CardHeader>
            <CardContent className="p-8 h-[350px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={genderData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {genderData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.fill} />
                    ))}
                  </Pie>
                  <RechartsTooltip />
                  <Legend verticalAlign="bottom" height={36}/>
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card className="border-none shadow-xl bg-white rounded-3xl overflow-hidden">
            <CardHeader className="bg-muted/30">
              <CardTitle className="flex items-center gap-2">
                <BarChart3 size={20} className="text-primary" /> Kelompok Usia (Estimasi)
              </CardTitle>
              <CardDescription>Distribusi penduduk berdasarkan rentang usia produktif.</CardDescription>
            </CardHeader>
            <CardContent className="p-8 h-[350px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={ageData}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} />
                  <XAxis dataKey="range" axisLine={false} tickLine={false} />
                  <YAxis axisLine={false} tickLine={false} />
                  <RechartsTooltip />
                  <Bar dataKey="count" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>

        <div className="bg-white p-8 rounded-3xl shadow-lg border text-center max-w-3xl mx-auto">
          <h3 className="text-xl font-bold mb-4">Catatan Informasi</h3>
          <p className="text-muted-foreground leading-relaxed">
            Data di atas merupakan rangkuman statistik agregat yang diperbarui secara berkala oleh Sekretariat Desa Insight. 
            Data ini digunakan untuk keperluan perencanaan pembangunan dan transparansi publik. 
            Untuk mendapatkan surat keterangan kependudukan secara spesifik, harap hubungi kantor desa pada jam operasional.
          </p>
        </div>
      </div>
    </div>
  );
}

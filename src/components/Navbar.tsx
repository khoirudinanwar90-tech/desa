
"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { Menu, X, ChevronDown, Leaf } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const navLinks = [
  { name: "Beranda", href: "/" },
  {
    name: "Profil",
    href: "/profil",
    submenu: [
      { name: "Tentang Desa", href: "/profil" },
      { name: "Visi & Misi", href: "/profil#visi-misi" },
      { name: "Struktur Organisasi", href: "/struktur" },
    ],
  },
  { name: "Data Penduduk", href: "/penduduk" },
  { name: "Berita", href: "/berita" },
  { name: "Galeri", href: "/galeri" },
  { name: "Pengumuman", href: "/pengumuman" },
  { name: "Kontak", href: "/kontak" },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={cn(
        "fixed w-full z-50 transition-all duration-300",
        isScrolled ? "bg-white/95 backdrop-blur-md shadow-md py-2" : "bg-transparent py-4"
      )}
    >
      <div className="container mx-auto px-4 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="bg-primary p-1.5 rounded-lg group-hover:rotate-12 transition-transform">
            <Leaf className="text-white h-6 w-6" />
          </div>
          <span className={cn("text-xl font-bold tracking-tight transition-colors", isScrolled ? "text-primary" : "text-white drop-shadow-md")}>
            Desa Insight
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-6">
          {navLinks.map((link) => (
            link.submenu ? (
              <DropdownMenu key={link.name}>
                <DropdownMenuTrigger asChild>
                  <button className={cn("flex items-center gap-1 font-medium hover:text-primary transition-colors", isScrolled ? "text-foreground" : "text-white")}>
                    {link.name} <ChevronDown className="h-4 w-4" />
                  </button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-48">
                  {link.submenu.map((sub) => (
                    <DropdownMenuItem key={sub.name} asChild>
                      <Link href={sub.href}>{sub.name}</Link>
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <Link
                key={link.name}
                href={link.href}
                className={cn("font-medium hover:text-primary transition-colors", isScrolled ? "text-foreground" : "text-white")}
              >
                {link.name}
              </Link>
            )
          ))}
          <Button asChild variant={isScrolled ? "default" : "secondary"} className="rounded-full px-6">
            <Link href="/admin/login">Admin</Link>
          </Button>
        </div>

        {/* Mobile Toggle */}
        <button
          className={cn("lg:hidden p-2 rounded-md", isScrolled ? "text-foreground" : "text-white")}
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Nav */}
      <div
        className={cn(
          "lg:hidden fixed inset-0 top-[64px] bg-white z-40 transition-transform duration-300 ease-in-out transform",
          isOpen ? "translate-x-0" : "translate-x-full"
        )}
      >
        <div className="flex flex-col p-6 gap-4">
          {navLinks.map((link) => (
            <div key={link.name} className="flex flex-col gap-2">
              {link.submenu ? (
                <>
                  <span className="font-bold text-lg text-primary">{link.name}</span>
                  <div className="pl-4 flex flex-col gap-2">
                    {link.submenu.map((sub) => (
                      <Link
                        key={sub.name}
                        href={sub.href}
                        onClick={() => setIsOpen(false)}
                        className="text-foreground hover:text-primary transition-colors"
                      >
                        {sub.name}
                      </Link>
                    ))}
                  </div>
                </>
              ) : (
                <Link
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="font-bold text-lg text-foreground hover:text-primary transition-colors"
                >
                  {link.name}
                </Link>
              )}
            </div>
          ))}
          <Button asChild className="mt-4 rounded-full">
            <Link href="/admin/login" onClick={() => setIsOpen(false)}>Admin Portal</Link>
          </Button>
        </div>
      </div>
    </nav>
  );
}

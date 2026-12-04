"use client";

import Link from "next/link";
import { LogIn } from "lucide-react";

// Demo site: üyelik sistemi yok, sadece giriş sayfasına bağlantı gösterilir.
export function NavbarUser() {
  return (
    <Link
      href="/auth/giris"
      className="flex items-center gap-1.5 text-cream/70 hover:text-cream transition-colors"
      aria-label="Giriş Yap"
    >
      <LogIn size={18} strokeWidth={1.5} />
    </Link>
  );
}

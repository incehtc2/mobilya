import { redirect } from "next/navigation";

// Demo site: üyelik sistemi yok.
export default function HesapPage() {
  redirect("/auth/giris?next=/hesap");
}

import { redirect } from "next/navigation";

// Demo site: sipariş geçmişi yok.
export default function SiparislerimPage() {
  redirect("/auth/giris?next=/hesap/siparisler");
}

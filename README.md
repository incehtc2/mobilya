# ARCA — Premium Mobilya (Demo)

Next.js 14 ile yazılmış demo mobilya mağazası. Harici bir veritabanına ihtiyaç duymaz.

## Çalıştırma

```bash
npm install
npm run dev
```

http://localhost:3000 adresini açın.

## Ürünler

Tüm kategori ve ürünler [src/data/catalog.ts](src/data/catalog.ts) dosyasındadır.
Ürün eklemek veya değiştirmek için bu dosyayı düzenleyin; görseller `public/images/` altında durur.

## Demo modu

- Üyelik, giriş ve sipariş geçmişi devre dışıdır (formlar bilgilendirme mesajı gösterir).
- Admin paneli (`/admin`) ürünleri listeler, ancak değişiklikler kaydedilmez.
- Sepet tarayıcıda saklanır. Ödeme için `.env.local` içinde `STRIPE_SECRET_KEY` tanımlıysa Stripe test ödemesi açılır.

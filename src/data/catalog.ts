import type { Category, Product } from "@/types";

/**
 * Sitenin varsayılan ürün kataloğu.
 * Harici bir veritabanına ihtiyaç duymaz; admin panelinden yapılan değişiklikler
 * `data/db.json` dosyasında saklanır ve bu listenin üzerine uygulanır.
 */

const CREATED = "2026-01-01T00:00:00.000Z";

export const SEED_CATEGORIES: Category[] = [
  { id: "oturma-odasi", name: "Oturma Odası", slug: "oturma-odasi", image: "/images/mobilya/7.jpg", created_at: CREATED },
  { id: "yatak-odasi", name: "Yatak Odası", slug: "yatak-odasi", image: "/images/mobilya/6.jpg", created_at: CREATED },
  { id: "yemek-odasi", name: "Yemek Odası", slug: "yemek-odasi", image: "/images/mobilya/16.jpg", created_at: CREATED },
  { id: "calisma-odasi", name: "Çalışma Odası", slug: "calisma-odasi", image: "/images/mobilya/13.jpg", created_at: CREATED },
  { id: "bahce-balkon", name: "Bahçe & Balkon", slug: "bahce-balkon", image: "/images/bahce/14.jpg", created_at: CREATED },
  { id: "aydinlatma", name: "Aydınlatma", slug: "aydinlatma", image: "/images/lamba/27.jpg", created_at: CREATED },
];

type SeedInput = {
  id: string;
  name: string;
  slug: string;
  description: string;
  price: number;
  discount_price?: number;
  category_id: string;
  images: string[];
  stock: number;
  featured?: boolean;
};

const SEED: SeedInput[] = [
  // ── Oturma Odası ──────────────────────────────────────────────
  {
    id: "urun-001",
    name: "Milano Berjer",
    slug: "milano-berjer",
    description:
      "Kapitone sırtlı, kanat formlu berjer. Krem bouclé kumaş döşemesi ve masif kayın ayaklarıyla okuma köşelerine sıcak bir karakter katar.",
    price: 18500,
    category_id: "oturma-odasi",
    images: ["/images/mobilya/1.jpg"],
    stock: 12,
    featured: true,
  },
  {
    id: "urun-002",
    name: "Lucca Modüler Kanepe",
    slug: "lucca-modular-kanepe",
    description:
      "Yuvarlak hatlı, alçak oturumlu modüler kanepe. Yumuşak dolgulu minderleri ve krem tonlu dokulu kumaşıyla sakin, ferah salonlar için tasarlandı.",
    price: 54000,
    discount_price: 46900,
    category_id: "oturma-odasi",
    images: ["/images/mobilya/2.jpg"],
    stock: 6,
    featured: true,
  },
  {
    id: "urun-003",
    name: "Como Üçlü Kanepe",
    slug: "como-uclu-kanepe",
    description:
      "İnce kolçaklı, sade çizgili üçlü kanepe. Açık bej kumaşı ve geniş oturma derinliğiyle minimal yaşam alanlarına kolayca uyum sağlar.",
    price: 42000,
    category_id: "oturma-odasi",
    images: ["/images/mobilya/3.jpg"],
    stock: 8,
  },
  {
    id: "urun-004",
    name: "Siena Hardal Kanepe",
    slug: "siena-hardal-kanepe",
    description:
      "Hardal sarısı kumaşı ve ahşap iskeletiyle mekâna enerji katan iki kişilik kanepe. Yuvarlatılmış minderleri uzun oturmalarda bile konfor sunar.",
    price: 38500,
    discount_price: 32900,
    category_id: "oturma-odasi",
    images: ["/images/mobilya/4.jpg"],
    stock: 5,
  },
  {
    id: "urun-005",
    name: "Torino Köşe Koltuk",
    slug: "torino-kose-koltuk",
    description:
      "L formunda, geniş şezlong bölümlü köşe koltuk. Antrasit ve gri tonlu kırlentleri, alçak profili ve derin oturumuyla kalabalık aileler için ideal.",
    price: 64000,
    category_id: "oturma-odasi",
    images: ["/images/mobilya/7.jpg"],
    stock: 4,
    featured: true,
  },
  {
    id: "urun-006",
    name: "Verona Adaçayı Kanepe",
    slug: "verona-adacayi-kanepe",
    description:
      "Adaçayı yeşili kumaşla kaplı, ince ahşap ayaklı üçlü kanepe. Sırt minderleri ayrılabilir; sade formu farklı dekorasyon stilleriyle uyum sağlar.",
    price: 47500,
    category_id: "oturma-odasi",
    images: ["/images/mobilya/9.jpg", "/images/lamba/9.jpg"],
    stock: 7,
  },
  {
    id: "urun-007",
    name: "Capri Kadife Berjer",
    slug: "capri-kadife-berjer",
    description:
      "Hardal tonlu kadife döşemeli, geniş oturumlu berjer. Kutu formu ve ince ahşap ayaklarıyla modern salonlarda dikkat çeken bir aksan parçası.",
    price: 16900,
    discount_price: 13900,
    category_id: "oturma-odasi",
    images: ["/images/mobilya/10.jpg"],
    stock: 10,
  },
  {
    id: "urun-008",
    name: "Positano Berjer",
    slug: "positano-berjer",
    description:
      "Açık mavi kumaşlı, kapitone sırtlı berjer. Konik ahşap ayakları ve kompakt ölçüleriyle yatak odası ya da okuma köşesi için idealdir.",
    price: 14500,
    category_id: "oturma-odasi",
    images: ["/images/mobilya/11.jpg"],
    stock: 9,
  },
  {
    id: "urun-009",
    name: "Atina Yan Sehpa",
    slug: "atina-yan-sehpa",
    description:
      "Siyah toz boyalı metal iskeletli, alt raflı yuvarlak yan sehpa. Koltuk yanında kitap, lamba ya da saksı için pratik bir yüzey sunar.",
    price: 4900,
    category_id: "oturma-odasi",
    images: ["/images/mobilya/8.jpg"],
    stock: 20,
  },
  {
    id: "urun-010",
    name: "Sorrento Salon Takımı",
    slug: "sorrento-salon-takimi",
    description:
      "Kanepe, dinlenme şezlongu ve orta sehpadan oluşan salon takımı. Krem kumaş ve açık ahşap detaylarıyla geniş, aydınlık salonlar için tasarlandı.",
    price: 89000,
    category_id: "oturma-odasi",
    images: ["/images/mobilya/18.jpg"],
    stock: 3,
  },

  // ── Yatak Odası ───────────────────────────────────────────────
  {
    id: "urun-011",
    name: "Floransa Yatak Odası Takımı",
    slug: "floransa-yatak-odasi-takimi",
    description:
      "Kumaş başlıklı karyola, komodin ve dinlenme koltuğundan oluşan takım. Koyu ahşap tonları ve yumuşak dokularıyla huzurlu bir yatak odası yaratır.",
    price: 72000,
    category_id: "yatak-odasi",
    images: ["/images/mobilya/6.jpg"],
    stock: 4,
    featured: true,
  },
  {
    id: "urun-012",
    name: "Bergamo Karyola",
    slug: "bergamo-karyola",
    description:
      "Alçak profilli, döşemeli başlıklı çift kişilik karyola. Sıcak kahve tonları ve sağlam ahşap iskeletiyle uzun yıllar kullanım için üretildi.",
    price: 39000,
    discount_price: 34500,
    category_id: "yatak-odasi",
    images: ["/images/mobilya/5.jpg"],
    stock: 6,
  },

  // ── Yemek Odası ───────────────────────────────────────────────
  {
    id: "urun-013",
    name: "Venezia Mermer Yemek Masası",
    slug: "venezia-mermer-yemek-masasi",
    description:
      "Doğal mermer görünümlü tablalı, 6 kişilik yemek masası ve döşemeli sandalyeler. Her yemeği özel bir davete dönüştüren zamansız bir takım.",
    price: 68000,
    discount_price: 59900,
    category_id: "yemek-odasi",
    images: ["/images/mobilya/17.jpg"],
    stock: 5,
    featured: true,
  },
  {
    id: "urun-014",
    name: "Ravenna Yemek Takımı",
    slug: "ravenna-yemek-takimi",
    description:
      "8 kişilik uzun ahşap masa ve ahşap iskeletli sandalyelerden oluşan yemek takımı. Kalabalık sofralar ve açık plan yaşam alanları için ideal.",
    price: 82000,
    category_id: "yemek-odasi",
    images: ["/images/mobilya/15.jpg"],
    stock: 3,
  },
  {
    id: "urun-015",
    name: "Modena Yemek Takımı",
    slug: "modena-yemek-takimi",
    description:
      "Koyu tablalı dikdörtgen masa ve krem döşemeli kavisli sandalyeler. Çağdaş çizgileriyle modern yemek odalarına sofistike bir dokunuş.",
    price: 56000,
    category_id: "yemek-odasi",
    images: ["/images/mobilya/16.jpg"],
    stock: 4,
  },

  // ── Çalışma Odası ─────────────────────────────────────────────
  {
    id: "urun-016",
    name: "Roma Çalışma Masası",
    slug: "roma-calisma-masasi",
    description:
      "Masif ceviz görünümlü, kapaklı üst bölmeli ve çekmeceli çalışma masası. Kablo ve kırtasiye için gizli saklama alanı sunar.",
    price: 35000,
    category_id: "calisma-odasi",
    images: ["/images/mobilya/13.jpg", "/images/lamba/14.jpg"],
    stock: 6,
    featured: true,
  },
  {
    id: "urun-017",
    name: "Pisa Çalışma Masası",
    slug: "pisa-calisma-masasi",
    description:
      "Beyaz lake yüzeyli, metal ayaklı kompakt çalışma masası. Ev ofisleri ve genç odaları için sade, ferah bir çözüm.",
    price: 14900,
    category_id: "calisma-odasi",
    images: ["/images/mobilya/12.jpg"],
    stock: 11,
  },
  {
    id: "urun-018",
    name: "Napoli Çalışma Köşesi",
    slug: "napoli-calisma-kosesi",
    description:
      "L formlu çalışma masası, duvar rafları ve ahşap yan modülden oluşan çalışma köşesi. Ofis koltuğu ile birlikte tam bir ev ofisi kurar.",
    price: 29500,
    discount_price: 24900,
    category_id: "calisma-odasi",
    images: ["/images/mobilya/19.jpg"],
    stock: 5,
  },

  // ── Bahçe & Balkon ────────────────────────────────────────────
  {
    id: "urun-019",
    name: "Portofino Rattan Köşe Takımı",
    slug: "portofino-rattan-kose-takimi",
    description:
      "Doğal tonlu sentetik rattan köşe koltuk, puf ve sehpadan oluşan bahçe takımı. Su itici minderleri ve UV dayanımlı örgüsüyle dört mevsim kullanılabilir.",
    price: 48000,
    category_id: "bahce-balkon",
    images: ["/images/bahce/14.jpg", "/images/bahce/28.jpg"],
    stock: 5,
    featured: true,
  },
  {
    id: "urun-020",
    name: "Sardinya Oturma Grubu",
    slug: "sardinya-oturma-grubu",
    description:
      "Koyu kahve rattan iskeletli köşe oturma grubu, cam tablalı yemek sehpası ve puf. Beyaz minderleriyle teraslar için şık bir seçenek.",
    price: 36500,
    discount_price: 31900,
    category_id: "bahce-balkon",
    images: ["/images/bahce/29.jpg"],
    stock: 6,
  },
  {
    id: "urun-021",
    name: "Elba Bahçe Seti",
    slug: "elba-bahce-seti",
    description:
      "Rattan kanepe, geniş orta sehpa ve yardımcı sehpalardan oluşan bahçe seti. Açık gri minderleri bahçenin yeşiliyle uyum içinde.",
    price: 42000,
    category_id: "bahce-balkon",
    images: ["/images/bahce/30.jpg"],
    stock: 4,
  },
  {
    id: "urun-022",
    name: "Ischia Asma Salıncak",
    slug: "ischia-asma-salincak",
    description:
      "Rattan örgülü yumurta formunda asma salıncak. Ayaklı metal standı sayesinde tavana montaj gerektirmez; minderi dahildir.",
    price: 12900,
    category_id: "bahce-balkon",
    images: ["/images/bahce/31.jpg"],
    stock: 8,
  },
  {
    id: "urun-023",
    name: "Taormina Teras Takımı",
    slug: "taormina-teras-takimi",
    description:
      "Siyah metal iskeletli kanepe ve ahşap sehpadan oluşan teras takımı. Kiremit rengi minderleri Akdeniz esintili dış mekânlar için ideal.",
    price: 39900,
    discount_price: 34900,
    category_id: "bahce-balkon",
    images: ["/images/bahce/32.jpg"],
    stock: 5,
  },

  // ── Aydınlatma ────────────────────────────────────────────────
  {
    id: "urun-024",
    name: "Palermo Kristal Avize",
    slug: "palermo-kristal-avize",
    description:
      "Altın varaklı kollar ve damla kristallerden oluşan 8 kollu klasik avize. Salon ve yemek odalarında ışığı zarifçe dağıtır.",
    price: 24500,
    category_id: "aydinlatma",
    images: ["/images/lamba/27.jpg"],
    stock: 4,
    featured: true,
  },
  {
    id: "urun-025",
    name: "Trieste Geometrik Sarkıt",
    slug: "trieste-geometrik-sarkit",
    description:
      "Siyah tel kafesli, farklı boylarda beş sarkıttan oluşan avize. Merdiven boşlukları ve yüksek tavanlı alanlar için endüstriyel bir dokunuş.",
    price: 6900,
    category_id: "aydinlatma",
    images: ["/images/lamba/20.jpg"],
    stock: 14,
  },
  {
    id: "urun-026",
    name: "Ancona Işın Sarkıt",
    slug: "ancona-isin-sarkit",
    description:
      "Merkezden yayılan ince metal çubuklarıyla güneş formunda sarkıt aydınlatma. Sıcak beyaz ışıkla mekâna dramatik gölgeler düşürür.",
    price: 8900,
    discount_price: 7400,
    category_id: "aydinlatma",
    images: ["/images/lamba/21.jpg"],
    stock: 9,
  },
  {
    id: "urun-027",
    name: "Asti Masa Lambası",
    slug: "asti-masa-lambasi",
    description:
      "Torna ahşap gövdeli, püsküllü kumaş abajurlu klasik masa lambası. Komodin ve konsollar için sıcak, nostaljik bir ışık.",
    price: 3900,
    category_id: "aydinlatma",
    images: ["/images/lamba/22.jpg"],
    stock: 18,
  },
  {
    id: "urun-028",
    name: "Rimini Hasır Sarkıt",
    slug: "rimini-hasir-sarkit",
    description:
      "Dalgalı formda el örgüsü hasır sarkıt. Doğal dokusu ve yumuşak ışığıyla bohem ve doğal dekorasyonlara uyum sağlar.",
    price: 5400,
    category_id: "aydinlatma",
    images: ["/images/lamba/23.jpg"],
    stock: 12,
  },
  {
    id: "urun-029",
    name: "Livorno Hasır Sarkıt Üçlü",
    slug: "livorno-hasir-sarkit-uclu",
    description:
      "Silindir formlu üç adet hasır örgü sarkıttan oluşan set. Yemek masası üstü veya ada mutfaklarda sıralı kullanım için idealdir.",
    price: 7900,
    category_id: "aydinlatma",
    images: ["/images/lamba/24.jpg"],
    stock: 10,
  },
  {
    id: "urun-030",
    name: "Parma Lambader",
    slug: "parma-lambader",
    description:
      "Parlak siyah boğumlu gövdeli, siyah kumaş abajurlu lambader. Okuma köşeleri ve salon köşeleri için şık bir dikey vurgu.",
    price: 6400,
    discount_price: 5200,
    category_id: "aydinlatma",
    images: ["/images/lamba/25.jpg"],
    stock: 15,
  },
];

export const SEED_PRODUCTS: Product[] = SEED.map((p, i) => {
  // Sıralamada "en yeni" seçeneğinin anlamlı çalışması için tarihleri kademelendir
  const date = new Date(Date.UTC(2026, 0, 1 + i)).toISOString();
  return {
    id: p.id,
    name: p.name,
    slug: p.slug,
    description: p.description,
    price: p.price,
    discount_price: p.discount_price ?? null,
    category_id: p.category_id,
    images: p.images,
    model_url: null,
    stock: p.stock,
    featured: p.featured ?? false,
    created_at: date,
    updated_at: date,
  };
});

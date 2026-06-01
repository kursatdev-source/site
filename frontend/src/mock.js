// Mock data for Ozon Danismanlik clone
import {
  Monitor, Search, Truck, Megaphone, Users, BookOpen, BarChart3, PhoneCall,
  Languages, FileSearch, Headphones
} from "lucide-react";

export const navLinks = [
  { label: "Hizmetler", href: "#hizmetler" },
  { label: "Süreç", href: "#nasil-calisiyoruz" },
  { label: "Paketler", href: "#paketler" },
  { label: "Referanslar", href: "#referanslar" },
  { label: "Eğitim", href: "#egitim" },
  { label: "SSS", href: "#sss" },
];

export const heroStats = [
  { value: "7+ Yıl", label: "E-İhracat Deneyimi" },
  { value: "500+", label: "Aktif Mağaza" },
  { value: "81 İl", label: "Tüm Türkiye" },
  { value: "%94", label: "Müşteri Memnuniyeti" },
];

export const analyticsCards = [
  { label: "Aylık Satış", value: "₽ 284K", change: "+38%" },
  { label: "Sipariş Sayısı", value: "1.247", change: "+22%" },
  { label: "Ortalama Puan", value: "4.87", change: "+0.12" },
  { label: "Reklam ROAS", value: "4.2x", change: "+0.8x" },
];

export const problems = [
  {
    title: "Rusça dil bariyeri",
    desc: "Ürün açıklamaları, müşteri iletişimi, panel ayarları — hepsi Rusça. Tek başına yönetmek neredeyse imkansız.",
  },
  {
    title: "Platform karmaşıklığı",
    desc: "Seller panel, komisyon yapısı, rFBS/FBO seçimi, reklam türleri — öğrenmesi aylar süren bir ekosistem.",
  },
  {
    title: "Lojistik karmaşası",
    desc: "Hangi kargo firması? Gümrük işlemleri? rFBS mi FBO mu? Yanlış seçim ciddi maliyetlere yol açıyor.",
  },
  {
    title: "Fiyatlama & kur riski",
    desc: "Ruble dalgalanmaları, Ozon komisyonları ve kargo maliyetleri hesaplanmadan yanlış fiyatlandırma zarar ettirir.",
  },
];

export const solutions = [
  "Rusça içerik & iletişim tamamen bize ait",
  "30 günde aktif, satışa hazır mağaza",
  "Size özel lojistik partner entegrasyonu",
  "Kâr hesaplama & birim ekonomisi analizi",
  "Hesap askıya alınma durumunda 24s müdahale",
  "Aylık performans raporu & strateji güncellemesi",
];

export const services = [
  {
    icon: Monitor, color: "#3b82f6",
    title: "Mağaza Kurulum & Aktivasyon",
    desc: "Ozon Global hesabı açılışı, doğrulama, belge süreçleri, mağaza kimliği ve ilk ürün yükleme dahil tam kurulum hizmeti.",
    tags: ["Hesap Açılışı", "Doğrulama", "Mağaza Kurgu"],
  },
  {
    icon: Search, color: "#14b8a6",
    title: "Ürün Listeleme & Ozon SEO",
    desc: "Rusça ürün başlığı ve açıklama yazımı, anahtar kelime araştırması, A+ içerik ve Ozon arama algoritması optimizasyonu.",
    tags: ["Rusça İçerik", "SEO", "A+ İçerik"],
  },
  {
    icon: Truck, color: "#f97316",
    title: "Lojistik & Fulfillment",
    desc: "rFBS ve FBO seçimi, lojistik partner entegrasyonu, gümrük danışmanlığı, kargo fiyat optimizasyonu ve iade yönetimi.",
    tags: ["rFBS & FBO", "Gümrük", "Kargo Optimizasyonu"],
  },
  {
    icon: Megaphone, color: "#3b82f6",
    title: "Reklam & Büyüme Yönetimi",
    desc: "Ozon Performance reklamları kurulumu, Search/Banner/SKU kampanyaları, ROAS optimizasyonu ve sezonsal promosyon planlaması.",
    tags: ["Performance Ads", "ROAS", "Kampanya"],
  },
  {
    icon: Users, color: "#22c55e",
    title: "Tam Hesap Yönetimi",
    desc: "Aylık mağaza operasyonu, sipariş takibi, müşteri mesajları, iade yanıtları, performans izleme ve aylık detaylı raporlama.",
    tags: ["Full Managed", "Raporlama", "SLA Destek"],
  },
  {
    icon: Languages, color: "#eab308",
    title: "Rusça Lokalizasyon",
    desc: "Profesyonel Türkçe→Rusça ürün çevirisi, Yandex Wordstat keyword araştırması ve Rusya pazarına özel pazarlama içerikleri.",
    tags: ["Çeviri", "Yandex SEO", "Copywriting"],
  },
  {
    icon: BarChart3, color: "#8b5cf6",
    title: "Analitik & Raporlama",
    desc: "Ozon Seller Analytics kurulum, satış dashboard, KPI takibi (GMV, dönüşüm, iade oranı) ve rakip benchmarking raporları.",
    tags: ["Dashboard", "KPI Takibi", "Benchmarking"],
  },
  {
    icon: PhoneCall, color: "#ef4444",
    title: "Acil Destek & Müdahale",
    desc: "Hesap askıya alma, ceza puanı, ürün kaldırma gibi acil durumlarda 24 saat içinde uzman müdahalesi ve çözüm garantisi.",
    tags: ["24s Yanıt", "Hesap Kurtarma", "Ceza Çözümü"],
  },
];

export const processSteps = [
  {
    num: "1", title: "Ücretsiz Strateji Görüşmesi", day: "Gün 1",
    desc: "Ürün portföyünüzü, hedef kategorinizi ve bütçenizi değerlendiriyoruz. Rusya pazarında sizin için gerçekçi satış potansiyeli analizi yapıyoruz. Bu görüşme tamamen ücretsiz ve bağlayıcı değildir.",
  },
  {
    num: "2", title: "Pazar & Rakip Analizi", day: "Gün 2-4",
    desc: "Ürünlerinizin Ozon'daki rekabet durumunu, fiyat aralığını ve kategori hacmini analiz ediyoruz. Hangi ürünlerin önce listeleneceğine, fiyatlandırmaya ve lojistik modeline karar veriyoruz.",
  },
  {
    num: "3", title: "Mağaza Kurulum & Listeleme", day: "Gün 5-14",
    desc: "Ozon Global hesabı açılıyor, doğrulama tamamlanıyor. Rusça ürün içerikleri yazılıyor, görseller optimize ediliyor, lojistik entegrasyonu kuruluyor. Mağaza satışa hazır hale geliyor.",
  },
  {
    num: "4", title: "Lansman & İlk Satışlar", day: "Gün 15-30",
    desc: "İlk reklam kampanyaları devreye alınıyor. Organik sıralama için SEO çalışmaları yapılıyor. İlk siparişleriniz gelmeye başlıyor ve süreç titizlikle izleniyor. Hedef: ilk 30 günde 50+ satış.",
  },
  {
    num: "5", title: "Büyüme & Ölçekleme", day: "Süregelen",
    desc: "Aylık raporlar, reklam optimizasyonu, yeni ürün lansmanları ve sezonsal kampanyalarla satışlarınızı katlamaya devam ediyoruz. Büyüdükçe stratejinizi güncelliyoruz.",
  },
];

export const whyUs = [
  { title: "Yalnızca Ozon Odaklı", desc: "Rakipler Ozon'u bir hizmet listesiyle sunar. Biz Ozon ekosistemine tam anlamıyla hakim, tek odaklı bir ekibiz." },
  { title: "Rusça Native Destek", desc: "Ekibimizde Rusça bilen uzmanlar var. Müşteri mesajları, ürün içerikleri ve Ozon desteğiyle iletişim problemsiz yürütülür." },
  { title: "30 Gün Aktif Mağaza Garantisi", desc: "Belgelerinizi teslim ettiğiniz andan itibaren 30 gün içinde mağaza aktif ve satışa hazır olur — garantiliyiz." },
  { title: "Kanıtlanmış Sonuçlar", desc: "500+ aktif mağaza, %94 müşteri memnuniyeti ve müşteri başına ortalama %340 GMV artışı. Rakamlar konuşuyor." },
];

export const counters = [
  { target: 500, suffix: "+", label: "Aktif Ozon Mağazası", sub: "Türkiye genelinde" },
  { target: 7, suffix: "+", label: "Yıllık Deneyim", sub: "E-ihracat sektöründe" },
  { target: 94, suffix: "%", label: "Müşteri Memnuniyeti", sub: "Bağımsız anket sonucu" },
  { target: 340, suffix: "%", label: "GMV Artışı", sub: "İlk 6 ayda müşteri başına" },
];

export const packages = {
  "Başlangıç": {
    badge: "Başlangıç Paketi", title: "Ozon'a İlk Adım",
    desc: "Ozon'a yeni başlayan firmalar için. Mağaza kurulumundan ilk satışa kadar her şey dahil. Rusya pazarını risksiz keşfedin, doğru temellerle büyüyün.",
    features: [
      "Ozon Global hesap açılışı ve doğrulama",
      "20 ürüne kadar Rusça listeleme",
      "Lojistik model seçimi ve kurulumu",
      "İlk reklam kampanyası kurulumu",
      "3 aylık temel destek",
    ],
    note: "Teklif almak için bizimle iletişime geçin. Ürün gamınıza ve hedeflerinize göre özel fiyatlandırma yapıyoruz.",
    cta: "Teklif İsteyin",
    extras: [
      { t: "30 Gün Aktivasyon Garantisi", d: "Belgelerinizden itibaren 30 günde mağaza aktif ve satışa hazır." },
      { t: "Birim Ekonomisi Analizi", d: "Ürün bazlı kâr hesabı, komisyon ve kargo maliyet analizi dahil." },
      { t: "Onboarding Eğitimi", d: "Ozon panelini kendi başınıza yönetmeniz için temel eğitim seansı." },
      { t: "Öncelikli Destek", d: "WhatsApp üzerinden hızlı yanıt ve acil durum desteği." },
    ],
  },
  "Büyüme": {
    badge: "Büyüme Paketi", title: "Hızlı Büyüme Motoru",
    desc: "Mağazası olan ancak satışlarını artırmak isteyen firmalar için. Reklam optimizasyonu, ürün kataloğu genişletme ve kategori liderliği hedefiyle çalışıyoruz.",
    features: [
      "Başlangıç paketi dahil tüm hizmetler",
      "100 ürüne kadar optimize listeleme",
      "Aylık reklam yönetimi ve optimizasyon",
      "Rakip izleme ve fiyat stratejisi",
      "Aylık detaylı KPI raporu",
      "Müşteri yorum yönetimi",
    ],
    note: "Aylık sözleşme bazlı çalışıyoruz. Uzun vadeli iş birliği için öncelikli destek ve indirimler sunulmaktadır.",
    cta: "Teklif İsteyin",
    extras: [
      { t: "ROAS Optimizasyonu", d: "Reklam harcamanızın getirisini maksimize eden sürekli optimizasyon." },
      { t: "Sezonsal Kampanyalar", d: "11.11, 8 Mart, Yeni Yıl gibi Rusya'nın büyük alışveriş günlerinde önden plan." },
      { t: "Kategori Liderliği Stratejisi", d: "Kategorinizde üst sıralarda yer almanız için organik + ücretli büyüme planı." },
      { t: "Aylık Strateji Görüşmesi", d: "Ekibimizle aylık zoom görüşmesi, sonraki ay planlaması ve hedef güncelleme." },
    ],
  },
  "Kurumsal": {
    badge: "Kurumsal Paket", title: "Tam Yönetim Çözümü",
    desc: "Büyük ölçekli üreticiler ve kurumsal firmalar için. Ozon operasyonunuzu tamamen devralıyor, büyüme stratejinizi hayata geçiriyoruz.",
    features: [
      "Büyüme paketi dahil tüm hizmetler",
      "Sınırsız ürün listeleme ve yönetimi",
      "Özel hesap yöneticisi ataması",
      "7/24 öncelikli destek hattı",
      "Çok mağaza yönetimi",
      "Şirket içi ekip eğitimleri",
    ],
    note: "Kurumsal paket fiyatlandırması tamamen özelleştirilmiş olup iş hacminize göre belirlenmektedir.",
    cta: "Kurumsal Görüşme Talep Et",
    extras: [
      { t: "Özel Hesap Yöneticisi", d: "Size özel atanmış, Ozon uzmanı bir hesap yöneticisi ile çalışın." },
      { t: "Çok Kategorili Strateji", d: "Farklı ürün kategorilerinde eş zamanlı büyüme ve dominans stratejisi." },
      { t: "Stok & Depo Planlaması", d: "FBO için stok planlaması, depo doluluk oranı yönetimi ve sipariş tahmini." },
      { t: "Haftalık Raporlama", d: "Haftalık GMV, reklam harcaması ve konversiyon raporu sunumu." },
    ],
  },
};

export const testimonials = [
  {
    text: "İlk başta Rusya pazarına girmekten çekiniyorduk. Dil bariyeri, lojistik, bilinmezlik... Ozon Danışmanlık ekibi her adımda yanımızdaydı. 4. ayda aylık 320.000 Ruble cirosuna ulaştık.",
    initials: "AK", name: "Ahmet K.", role: "Tekstil — İstanbul",
    metric: "+320K ₽", metricLabel: "Aylık ciro (4. ay)",
  },
  {
    text: "21 günde mağazam açıldı, 35. günde ilk siparişim geldi. Reklam ROAS'ım 3.8 oldu. Artık Ozon, ihracat gelirimizin yüzde 60'ı. Kesinlikle tavsiye ederim.",
    initials: "SY", name: "Selin Y.", role: "Kozmetik — Ankara",
    metric: "3.8x ROAS", metricLabel: "Reklam getirisi",
  },
  {
    text: "Hesabım askıya alındığında paniğe kapıldım. 2 günde sorunu çözdüler. Yalnızca bu müdahale bile tüm yatırımımın karşılığını verdi. Acil destek hizmetleri gerçekten hayat kurtarıyor.",
    initials: "MÖ", name: "Murat Ö.", role: "Ev Tekstili — Bursa",
    metric: "2 Gün", metricLabel: "Hesap kurtarma",
  },
];

export const academy = [
  { level: "Temel Seviye", title: "Ozon Başlangıç Kampı", desc: "Sıfırdan Ozon: Hesap açılış, panel tanıtımı, ilk ürün yükleme ve lojistik seçimi. 8 saatlik kapsamlı eğitim.", meta: ["8 Saat", "Online / Kayıtlı"], icon: BookOpen, color: "#3b82f6" },
  { level: "Orta Seviye", title: "Ozon Reklam Yönetimi", desc: "Performance reklamları, ROAS hesaplama ve bütçe optimizasyonu. Uygulamalı vaka çalışmaları dahil.", meta: ["6 Saat", "Online / Canlı"], icon: Megaphone, color: "#f97316" },
  { level: "Orta Seviye", title: "Rusya Pazarı Stratejisi", desc: "Rus tüketici davranışları, sezonsal trendler, fiyatlandırma psikolojisi ve kategori penetrasyon stratejileri.", meta: ["4 Saat", "Online / Kayıtlı"], icon: FileSearch, color: "#8b5cf6" },
  { level: "İleri Seviye", title: "1:1 Mentörlük Seansı", desc: "Uzman danışmanlarımızla birebir görüşme. Kendi mağazaüzünüzden uygulamalı analiz ve strateji önerileri.", meta: ["2 Saat/Seans", "Birebir / Zoom"], icon: Headphones, color: "#22c55e" },
];

export const faqs = [
  { q: "Ozon'da Türkiye'den satış yapabilir miyim?", a: "Evet. Türkiye'de kayıtlı işletmeler Ozon Global üzerinden Rusya'ya ürün satabilir. Rusya'da şirket kurmanıza gerek yoktur. Türkiye vergi kimlik numaranız ve şirket belgelerinizle kayıt yaptırabilirsiniz." },
  { q: "Mağaza kurulumu ne kadar sürer?", a: "Belgeleriniz eksiksiz teslim edildiğinde ortalama 7-21 iş günü içinde mağaza aktif hale gelir. 30 günde aktivasyon garantisi sunuyoruz." },
  { q: "Rusça bilmem gerekiyor mu?", a: "Hayır. Rusça ürün açıklaması yazımı, müşteri iletişimi ve Ozon destek yazışmaları ekibimiz tarafından yürütülmektedir. Siz yalnızca ürününüzü ve hedeflerinizi bizimle paylaşmanız yeterlidir." },
  { q: "rFBS ve FBO arasındaki fark nedir?", a: "rFBS'de ürünleri Türkiye deponuzdan gönderirsiniz — daha az ön yatırım gerektirir. FBO'da Ozon deposuna stok gönderirsiniz — daha hızlı teslimat ve yüksek görünürlük sağlar. Görüşmemizde sizin için en uygun modeli birlikte belirleriz." },
  { q: "Ozon'dan ödeme nasıl alınır?", a: "Ozon Global satıcıları gelirlerini USD veya EUR olarak uluslararası banka hesaplarına aktarabilmektedir. Ödeme süreci genellikle 7-14 iş günü içinde gerçekleşir." },
  { q: "Hangi ürünleri Ozon'da satamam?", a: "Alkol, tütün, ilaç, silah ve bazı hayvan ürünleri yasak kategorilerdir. Diğer kategorilerin büyük çoğunluğu için satış mümkündür. Ürün kategorinizin durumunu ücretsiz görüşmemizde değerlendirebiliriz." },
  { q: "Mevcut Ozon mağazam var, büyütmek istiyorum?", a: "Büyüme paketimiz tam size göre. Reklam optimizasyonu, kategori SEO, rakip analizi ve yeni ürün lansman stratejileriyle mevcut mağazanızın satışlarını katlamak için çalışıyoruz." },
];

export const sectors = [
  "Tekstil ve Hazır Giyim", "Kozmetik ve Kişisel Bakım", "Ev Ürünleri ve Dekorasyon",
  "Elektronik ve Aksesuarlar", "Gıda ve İçecek", "Spor ve Outdoor", "Oyuncak ve Hobi", "Diğer",
];

export const contactInfo = [
  { label: "Telefon ve WhatsApp", value: "+90 531 358 01 01" },
  { label: "E-posta", value: "info@ozondanismanlik.com" },
  { label: "Ortalama Yanıt", value: "2 saat (mesai saatlerinde)" },
];

export const WHATSAPP_URL = "https://wa.me/905313580101?text=Merhaba%2C%20Ozon%20Dan%C4%B1%C5%9Fmanl%C4%B1k%20hakk%C4%B1nda%20bilgi%20almak%20istiyorum.";

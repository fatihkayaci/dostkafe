// Ana sayfa taslaklarının (yeni-2, yeni-3) ortak içeriği.
// Metin ve veriler tasarımdan ayrı durur; içerik değişecekse burası güncellenir.

export const RIGS = [
  {
    name: 'Gold masa',
    hz: '165 Hz',
    // Saatlik ücret; yazılınca masa kartında görünür (ör. '60'). Boşken gösterilmez.
    price: '100',
    vip: false,
    specs: [
      ['Ekran kartı', 'NVIDIA RTX 3060'],
      ['İşlemci', 'AMD Ryzen 5 7600X'],
      ['Bellek', '32 GB DDR5'],
      ['Monitör', 'AOC, 165 Hz'],
      ['Soğutma', 'Hyper 212 kule tipi'],
      ['Mouse ve klavye', 'ASUS ROG, Razer'],
      ['Kulaklık', '7+1, bas ve titreşimli'],
    ],
  },
  {
    name: 'VIP masa',
    hz: '240 Hz',
    price: '150',
    vip: true,
    specs: [
      ['Ekran kartı', 'NVIDIA RTX 4070'],
      ['İşlemci', 'Intel i7-12700F'],
      ['Bellek', '32 GB'],
      ['Monitör', 'AOC, 240 Hz'],
      ['Soğutma', 'Sıvı soğutma'],
      ['Mouse ve klavye', 'Zowie, ASUS ROG mekanik'],
      ['Kulaklık', '7+1, bas ve titreşimli'],
    ],
  },
];

export const GAMES = [
  'Counter-Strike 2', 'Valorant', 'GTA V', 'PUBG', 'Call of Duty', 'Dota 2', 'Apex Legends',
  'Rainbow Six Siege', 'Red Dead Redemption 2', 'Cyberpunk 2077', 'Forza Horizon 5', 'Rust',
  'Euro Truck Simulator 2', 'Dead by Daylight', 'It Takes Two', 'Age of Empires 2', 'Mount & Blade: Warband', 'Zula',
];

// Ana sayfadaki Oyunlar bölümü: türe göre dört kare ve altındaki liste.
export const OYUNLAR = {
  fps: ['Counter-Strike 2', 'Valorant', 'PUBG', 'Call of Duty', 'Apex Legends', 'Rainbow Six Siege'],
  moba: ['Dota 2'],
  yaris: ['Forza Horizon 5', 'Euro Truck Simulator 2'],
  spor: ['eFootball 2024', 'FIFA 23'],
  diger: [
    'GTA V', 'Red Dead Redemption 2', 'Cyberpunk 2077', 'Rust', 'The Forest', 'Dead by Daylight', 'It Takes Two',
    'Human Fall Flat', 'Age of Empires 2', 'Mount & Blade: Warband', 'Zula',
  ],
};

export const CAFE_EXTRAS = [
  { t: 'Oyun hesabın yoksa sorun değil', d: 'Kafenin hesaplarıyla oturup doğrudan oynarsın.' },
  { t: 'Mutfak bizim', d: 'Tost ve atıştırmalıklar dışarıdan gelmiyor, burada hazırlanıyor.' },
  { t: 'Turnuvalar', d: '2018’den beri turnuva ve etkinlik düzenliyoruz.' },
];

export const PROOF = [
  { v: '%0', l: '100 kullanıcı aynı anda bağlıyken hata oranı', short: 'Hata oranı, 100 kullanıcı' },
  { v: '2,95 › 1,46 sn', l: 'Yanıt süresi (p95), iyileştirme öncesi ve sonrası', short: 'Yanıt süresi (p95)' },
  { v: '4', l: 'Ayrı ekranı olan rol: yönetici, garson, mutfak, kasa', short: 'Ayrı ekranı olan rol' },
];

export const BUILD = [
  { t: 'Web', d: 'Her ekrana uyan, hızlı açılan siteler ve web uygulamaları.' },
  { t: 'Mobil', d: 'iOS ve Android için uygulamalar.' },
  { t: 'Oyun', d: 'Fikirden oynanabilir sürüme oyun geliştirme.' },
  { t: 'Masaüstü ve otomasyon', d: 'İşletmene özel yazılım ve iş akışı otomasyonu.' },
];

export const STORY = [
  { y: '2003', t: 'Dost İnternet Cafe', d: '1 Mart’ta Tarabya’da kapılarımızı açtık.' },
  { y: '2018', t: 'Dost Oyun Merkezi', d: 'İsim ve konsept yenilendi; turnuvalar başladı.' },
  { y: '2024', t: 'Yazılım ekibi', d: 'Aynı çatı altında .NET ile yazılım geliştirmeye başladık.' },
  { y: '2026', t: 'Dost Kafe & Yazılım', d: 'Kafe ve yazılım stüdyosu tek isimde birleşti.' },
];

export const HOME_DESCRIPTION =
  "2003'ten beri Tarabya'da internet kafe: RTX 4070 VIP masalar, her gün 11.00–02.00. Aynı çatı altında web, mobil ve masaüstü yazılım geliştirme.";

// Açılıştaki iki kapının altında duran kısa bilgiler.
export const FACTS = [
  { v: '2003', l: 'yılından beri aynı sokakta' },
  { v: '11.00 – 02.00', l: 'her gün açık' },
  { v: '240 Hz', l: 'RTX 4070’li VIP masalar' },
  { v: 'Canlıda', l: 'çalışan restoran kasa sistemi' },
];

export const FAQ = [
  { q: 'Masa ayırtabilir miyim?', a: 'Evet. WhatsApp’tan yazman ya da telefonla araman yeterli; Gold ve VIP masalar için ayrı ayrı yer ayırtabilirsin.' },
  { q: 'Oyun hesabım yok, yine de oynayabilir miyim?', a: 'Oynayabilirsin. Kafenin kendi oyun hesapları var; oturup doğrudan oyuna girersin.' },
  { q: 'Kaça kadar açıksınız?', a: 'Haftanın yedi günü 11.00’de açıyor, gece 02.00’de kapatıyoruz.' },
  { q: 'Kafede yiyecek bir şey var mı?', a: 'Var. Tost ve atıştırmalıkları kendi mutfağımızda hazırlıyoruz.' },
  { q: 'Ne tür yazılım geliştiriyorsunuz?', a: 'Web siteleri ve web uygulamaları, iOS ve Android uygulamaları, oyunlar, masaüstü yazılım ve işletmeye özel otomasyon.' },
  { q: 'Yazılım projem için nasıl teklif alırım?', a: 'Fikrini WhatsApp’tan kısaca yaz. Önce ihtiyacını dinleyip hedefi birlikte netleştiriyoruz, sonra kapsam ve süre üzerine konuşuyoruz.' },
];

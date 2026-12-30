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

export const BUILD = [
  { t: 'Web', d: 'Her ekrana uyan, hızlı açılan siteler ve web uygulamaları.' },
  { t: 'Mobil', d: 'iOS ve Android için uygulamalar.' },
  { t: 'Oyun', d: 'Fikirden oynanabilir sürüme oyun geliştirme.' },
  { t: 'Masaüstü ve otomasyon', d: 'İşletmene özel yazılım ve iş akışı otomasyonu.' },
];

export const HOME_DESCRIPTION =
  "2003'ten beri Tarabya'da internet kafe: RTX 4070 VIP masalar, her gün 11.00–02.00. Aynı çatı altında web, mobil ve masaüstü yazılım geliştirme.";

export const FAQ = [
  { q: 'Masa ayırtabilir miyim?', a: 'Evet. WhatsApp’tan yazman ya da telefonla araman yeterli; Gold ve VIP masalar için ayrı ayrı yer ayırtabilirsin.' },
  { q: 'Oyun hesabım yok, yine de oynayabilir miyim?', a: 'Oynayabilirsin. Kafenin kendi oyun hesapları var; oturup doğrudan oyuna girersin.' },
  { q: 'Kaça kadar açıksınız?', a: 'Haftanın yedi günü 11.00’de açıyor, gece 02.00’de kapatıyoruz.' },
  { q: 'Kafede yiyecek bir şey var mı?', a: 'Var. Tost ve atıştırmalıkları kendi mutfağımızda hazırlıyoruz.' },
  { q: 'Ne tür yazılım geliştiriyorsunuz?', a: 'Web siteleri ve web uygulamaları, iOS ve Android uygulamaları, oyunlar, masaüstü yazılım ve işletmeye özel otomasyon.' },
  { q: 'Yazılım projem için nasıl teklif alırım?', a: 'Fikrini WhatsApp’tan kısaca yaz. Önce ihtiyacını dinleyip hedefi birlikte netleştiriyoruz, sonra kapsam ve süre üzerine konuşuyoruz.' },
];

// Oyunlar sayfasındaki dört cam parçası (KirikCam.astro): tür, resim (cam-<ad>.webp), bilindik oyunları (oyun)
// ve parçaya tıklanınca çıkan öbürleri (dahasi). Adlar kafenin 2024 Steam listesinden, Valorant ayrı
export const GECE = [
  { ad: 'fps', tur: 'FPS', alt: 'Yağmurda kasklı asker, arkasında helikopterler', oyun: ['Counter-Strike 2', 'Valorant', 'PUBG', 'Rainbow Six Siege'],
    dahasi: ['Apex Legends', 'Call of Duty', 'The Finals', 'Battlefield 1', 'Battlefield 4', 'Battlefield V', 'Left 4 Dead 2', 'Payday 2', 'Half-Life', 'Far Cry 5', 'Black Squad', 'Zula', 'Arma 3', 'Rust'] },
  { ad: 'moba', tur: 'Strateji', alt: 'Miğferi karla kaplı şövalyenin gözü', oyun: ['Dota 2', 'Mount & Blade: Warband', 'Age of Empires 2'],
    dahasi: ['Battlerite', 'Cossacks: Back to War', 'Cities: Skylines', 'F1 Manager 2022'] },
  { ad: 'yaris', tur: 'Yarış', alt: 'Kaskının camına ışıklar vuran yarışçı', oyun: ['Forza Horizon 5', 'GTA V', 'Euro Truck Simulator 2'],
    dahasi: ['Forza Horizon 4', 'Need for Speed Heat', 'The Crew 2', 'Assetto Corsa', 'Assetto Corsa Competizione', 'F1 22', 'MotoGP 21', 'GTA IV'] },
  { ad: 'spor', tur: 'Futbol', alt: 'Yağmurda çamurlu topa vuran krampon', oyun: ['FIFA 23', 'eFootball 2024'],
    dahasi: ['PES 2016'] },
];

// Mutfak: ana sayfadaki "Acıktın mı?" bölümü ve Yemek sayfası buradan okunur.
// fiyat: yazılınca görünür (ör. '180'); boşken gösterilmez. resim: public/assets/anasayfa/sofra-<id>.webp (araclar/tost/tabak.py), olcu: o resmin eni ve boyu
// kat: ana sayfada havada açılan katmanlar ve yanlarındaki miktar (ekmek, kasar, sucuk, yumurta, patates)
export const KATMAN = { ekmek: 'Tandır ekmeği', kasar: 'Kaşar', sucuk: 'Sucuk', yumurta: 'Yumurta', patates: 'Patates' };
export const YEMEKLER = [
  { id: 'lezzet', olcu: [1091, 826], ad: 'Tost Lezzet Pınarı', fiyat: '', yazi: 'Sucuk, kaşar, yumurta ve patates kızartması bir arada.', alt: 'Kesilmiş tost dilimleri, arasından kaşar akıyor', kat: { ekmek: '140 g', kasar: '30 g', sucuk: '25 g', yumurta: '1 tane', patates: '100 g' }, malzeme: ['140 g tandır ekmeği', '100 g patates kızartması', '30 g kaşar', '25 g sucuk', '1 yumurta', 'Ketçap ya da domates', 'İstersen yeşil biber', 'Kornişon turşu'] },
  { id: 'sade', olcu: [1138, 911], ad: 'Tost', fiyat: '', yazi: 'Sucuk ve kaşar.', alt: 'Uzayan kaşarı ve sucuğu görünen tost', kat: { ekmek: '140 g', kasar: '30 g', sucuk: '25–35 g' }, malzeme: ['140 g tandır ekmeği', '25–35 g sucuk', '30 g kaşar', 'Ketçap ve mayonez', 'Kornişon turşu'] },
  { id: 'yumurtali', olcu: [1385, 701], ad: 'Yumurtalı Tost', fiyat: '', yazi: 'Sucuklu, kaşarlı, yumurtalı.', alt: 'Üst üste dizilmiş yumurtalı tost dilimleri', kat: { ekmek: '140 g', kasar: '30 g', sucuk: '25–35 g', yumurta: '1 tane' }, malzeme: ['140 g tandır ekmeği', '25–35 g sucuk', '30 g kaşar', '1 yumurta', 'Ketçap ve mayonez', 'Kornişon turşu'] },
  { id: 'patatesli', olcu: [1400, 723], ad: 'Patates Tost', fiyat: '', yazi: 'İçi bol patates, kaşarla.', alt: 'İçi patates kızartması dolu tost', kat: { ekmek: '140 g', kasar: '30 g', patates: '100 g' }, malzeme: ['140 g tandır ekmeği', '100 g patates kızartması', '30 g kaşar', 'Ketçap ve mayonez', 'Kornişon turşu'] },
  { id: 'patates', olcu: [1355, 725], ad: 'Patates Kızartması', fiyat: '', yazi: 'Yağsız kızarır. 11 çeşit baharatı kendimiz karıştırıyoruz.', alt: 'Bol baharatlı patates kızartması', kat: { patates: '250 g' }, malzeme: ['250 g patates', 'Ketçap ve mayonez'] },
];
// yalnız Yemek sayfasında, tostların ardından gelir
export const YANINA = [
  { id: 'icecek', olcu: [1341, 760], ad: 'Soğuk İçecek', fiyat: '', yazi: 'Dolaptan, buz gibi.', alt: 'Buzun içinde terlemiş şişe ve kutu içecekler', malzeme: ['Kola', 'gazoz', 'soğuk çay', 'meyve suyu', 'enerji içeceği', 'soda', 'su'] },
  { id: 'atistirmalik', olcu: [1349, 685], ad: 'Atıştırmalık', fiyat: '', yazi: 'İki el arasına.', alt: 'Cips, çikolata, gofret ve bisküvi yığını', malzeme: ['Çikolata', 'gofret', 'bisküvi', 'kurabiye', 'cips'] },
];

// Mutfak: ana sayfadaki "Acıktın mı?" bölümü ve Yemek sayfası buradan okunur.
// fiyat: yazılınca görünür (ör. '180'); boşken gösterilmez. resim: public/assets/anasayfa/tabak-<id>.webp (araclar/tost/tabak.py)
// kat: ana sayfada havada açılan katmanlar ve yanlarındaki miktar (ekmek, kasar, sucuk, yumurta, patates)
export const KATMAN = { ekmek: 'Tandır ekmeği', kasar: 'Kaşar', sucuk: 'Sucuk', yumurta: 'Yumurta', patates: 'Patates' };
export const YEMEKLER = [
  { id: 'lezzet', ad: 'Tost Lezzet Pınarı', fiyat: '', yazi: 'Sucuk, kaşar, yumurta ve patates kızartması bir arada.', alt: 'Kesilmiş tost dilimleri, arasından kaşar akıyor', kat: { ekmek: '140 g', kasar: '30 g', sucuk: '25 g', yumurta: '1 tane', patates: '100 g' }, malzeme: ['140 g tandır ekmeği', '100 g patates kızartması', '30 g kaşar', '25 g sucuk', '1 yumurta', 'Ketçap ya da domates', 'İstersen yeşil biber', 'Kornişon turşu'] },
  { id: 'sade', ad: 'Tost', fiyat: '', yazi: 'Sucuk ve kaşar.', alt: 'Uzayan kaşarı ve sucuğu görünen tost', kat: { ekmek: '140 g', kasar: '30 g', sucuk: '25–35 g' }, malzeme: ['140 g tandır ekmeği', '25–35 g sucuk', '30 g kaşar', 'Ketçap ve mayonez', 'Kornişon turşu'] },
  { id: 'yumurtali', ad: 'Yumurtalı Tost', fiyat: '', yazi: 'Sucuklu, kaşarlı, yumurtalı.', alt: 'Tepside dilimlenmiş yumurtalı tost', kat: { ekmek: '140 g', kasar: '30 g', sucuk: '25–35 g', yumurta: '1 tane' }, malzeme: ['140 g tandır ekmeği', '25–35 g sucuk', '30 g kaşar', '1 yumurta', 'Ketçap ve mayonez', 'Kornişon turşu'] },
  { id: 'patatesli', ad: 'Patates Tost', fiyat: '', yazi: 'İçi bol patates, kaşarla.', alt: 'İçi patates kızartması dolu tost', kat: { ekmek: '140 g', kasar: '30 g', patates: '100 g' }, malzeme: ['140 g tandır ekmeği', '100 g patates kızartması', '30 g kaşar', 'Ketçap ve mayonez', 'Kornişon turşu'] },
  { id: 'patates', ad: 'Patates Kızartması', fiyat: '', yazi: 'Yağsız kızarır. 11 çeşit baharatı kendimiz karıştırıyoruz.', alt: 'Tepsi dolusu baharatlı patates kızartması', kat: { patates: '250 g' }, malzeme: ['250 g patates', 'Ketçap ve mayonez'] },
];

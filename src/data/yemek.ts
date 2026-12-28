// Mutfak: ana sayfadaki "Acıktın mı?" bölümü ve Yemek sayfası buradan okunur.
// fiyat: yazılınca görünür (ör. '180'); boşken gösterilmez. foto: public/assets/anasayfa/yemek-<id>.webp
export const YEMEKLER = [
  { id: 'lezzet', ad: 'Tost Lezzet Pınarı', fiyat: '', yazi: 'Sucuk, kaşar, yumurta ve patates kızartması bir arada.', alt: 'Kesilmiş tost dilimleri, arasından kaşar akıyor', malzeme: ['140 g tandır ekmeği', '100 g patates kızartması', '30 g kaşar', '25 g sucuk', '1 yumurta', 'Ketçap ya da domates', 'İstersen yeşil biber', 'Kornişon turşu'] },
  { id: 'sade', ad: 'Tost', fiyat: '', yazi: 'Sucuk ve kaşar.', alt: 'Uzayan kaşarı ve sucuğu görünen tost', malzeme: ['140 g tandır ekmeği', '25–35 g sucuk', '30 g kaşar', 'Ketçap ve mayonez', 'Kornişon turşu'] },
  { id: 'yumurtali', ad: 'Yumurtalı Tost', fiyat: '', yazi: 'Sucuklu, kaşarlı, yumurtalı.', alt: 'Tepside dilimlenmiş yumurtalı tost', malzeme: ['140 g tandır ekmeği', '25–35 g sucuk', '30 g kaşar', '1 yumurta', 'Ketçap ve mayonez', 'Kornişon turşu'] },
  { id: 'patatesli', ad: 'Patates Tost', fiyat: '', yazi: 'İçi bol patates, kaşarla.', alt: 'İçi patates kızartması dolu tost', malzeme: ['140 g tandır ekmeği', '100 g patates kızartması', '30 g kaşar', 'Ketçap ve mayonez', 'Kornişon turşu'] },
  { id: 'patates', ad: 'Patates Kızartması', fiyat: '', yazi: 'Yağsız kızarır. 11 çeşit baharatı kendimiz karıştırıyoruz.', alt: 'Tepsi dolusu baharatlı patates kızartması', malzeme: ['250 g patates', 'Ketçap ve mayonez'] },
];

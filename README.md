# Dost Kafe & Yazılım

dostkafe.com'un Astro ile yazılmış statik sitesi.

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # çıktı: dist/  (hosting'e bu klasör yüklenir)
```

## Nerede ne var

| Değiştirmek istediğin | Dosya |
| --- | --- |
| Telefon, adres, saatler, e-posta, sosyal medya | `src/data/site.ts` |
| Renkler, fontlar, boşluklar | `src/styles/global.css` (`:root` token'ları) |
| Kafe fiyatları, sistemler, menü, oyunlar | `src/pages/kafe.astro` (üstteki diziler) |
| Ana sayfa: metinler | `src/pages/index.astro` |
| Ana sayfa: ücretler ve oyun listesi | `src/data/home.ts` (`RIGS`, `OYUNLAR`) |
| Ana sayfa: hareketler, stil, görsel ve videolar | `src/scripts/anasayfa.js`, `src/styles/anasayfa.css`, `public/assets/anasayfa/` |
| Projeler | `src/content/projeler/*.md` |
| Blog yazıları | `src/content/blog/*.md` (`draft: true` olanlar yayına çıkmaz) |
| Görseller | `public/assets/` |

Görseli olmayan yerlerde çizgili yer tutucu kutular görünür. `Photo` bileşenine `src` verildiğinde yerlerine gerçek fotoğraflar gelir.

## Formlar

`.env.example` dosyasını `.env` adıyla kopyala ve `PUBLIC_WEB3FORMS_KEY` değerini gir. Anahtar [web3forms.com](https://web3forms.com) üzerinden ücretsiz alınıyor. Anahtar tanımlıysa formlar e-posta gönderir. Tanımlı değilse form içeriği WhatsApp'ta hazır mesaj olarak açılır.

`legacy/` klasöründe eski HTML tasarımı referans olarak duruyor; build'e dahil değil.

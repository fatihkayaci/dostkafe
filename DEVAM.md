# Dost Kafe sitesi, devam notu (28 Aralık 2026)

Yeni oturumda bu dosyayı oku, sonra kaldığımız yerden devam et.

## Nerede ne var
- Repo: `fatihkayaci/dostkafe` (Astro 7). `main` dalına giden her şey Vercel ile https://dostkafe.vercel.app adresinde yayına çıkar. Fatih istemeden `main`'e gönderme.
- Yandaki önizleme sayfası (yalnız Fatih görüyor): https://claude.ai/artifact/YVtkHpVU9qk1HMNrJuXuda . `npm run build` sonrası `araclar/sokak/getir.py` ile hazırlanıyordu (yollar eski oturuma ait).
- Ana sayfa: `src/pages/index.astro`, `src/scripts/anasayfa.js`, `src/styles/anasayfa.css`.

## Ana sayfanın akışı
Kapı açılışı, masa filmi, ekrandan salon maketi (ışıklar bölüm bölüm yanar), VIP, okçu ve oyun karakterleri, şimşek, sokak filmi (adam yağmurda dükkana yürür, kasaya adım adım döner), kamera geri çekilir, gece dükkan görünümü sayfanın altı olur.

## Sokak filmi ve alt kısım
- `kapiTick()`: 226 kare, `sokak5-a..d.json` (telefon yalnız a ve b), son kare `sokak5-son.webp`. `SBIT=3.45`, `#kapi` yüksekliği 545svh; biri değişirse öbürü de değişmeli.
- `sokak-veri.js`: `GEC`, gece fotoğrafını son film karesine oturtan eşleme. `alt-gece3.webp` değişirse yeniden hesaplanmalı.
- `araclar/sokak/`: kareleri üreten betikler (ham kareler repoda yok).

## Fatih'in tercihleri
- Türkçe, kısa, sade anlat. Büyük değişiklikte önce öner, adım adım git.
- Küçük düzeltme isteyince yalnız onu değiştir, bütün resmi yeniden üretme.
- Kaydırırken boş bekleme olmasın. Yapay duran, çöl gibi sarı resim olmasın.
- Bitti demeden önce sayfaya kendi Chrome'unda bak.
- Flow kredisi harcamadan önce her seferinde sor.
- Güvenlik kameraları, müşteri yüzleri siteye girmez.

## Sırada
1. İçerikler ve yazılar (Fatih "içeriklere geleceğiz" dedi). Doğrulanacaklar: 500 mü 130 mu oyun, VIP kasanın parçaları, PlayStation ücreti.
2. Gerçek telefonda deneme.
3. VIP videosunun kalitesi, Yazılım/Kafe/Projeler sayfalarının yeni görünüme uydurulması, www.dostkafe.com alan adı.

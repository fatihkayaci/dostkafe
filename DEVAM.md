# Dost Kafe sitesi, devam notu (28 Aralık 2026)

Yeni oturumda bu dosyayı oku, sonra kaldığımız yerden devam et.

## Nerede ne var
- Repo: `fatihkayaci/dostkafe` (Astro 7). `main` dalına giden her şey Vercel ile https://dostkafe.vercel.app adresinde yayına çıkar. Fatih istemeden `main`'e gönderme.
- Yandaki önizleme sayfası (yalnız Fatih görüyor): https://claude.ai/artifact/YVtkHpVU9qk1HMNrJuXuda . `npm run build` sonrası `araclar/onizleme.py` ile hazırlanır.
- Ana sayfa: `src/pages/index.astro`, `src/scripts/anasayfa.js`, `src/styles/anasayfa.css`.

## Ana sayfanın akışı
Kapı açılışı, masa filmi, ekrandan salon maketi (ışıklar bölüm bölüm yanar), VIP, okçu ve oyun karakterleri, mutfak (Acıktın mı?), şimşek, sokak filmi (adam yağmurda dükkana yürür, kasaya adım adım döner), kamera tabeladaki DOST yazısına yaklaşır, o yazı footer'daki logonun üstüne oturur, salon ışıkları ve ıslak zemindeki yansıma belirir.

## Sokak filmi ve alt kısım
- `kapiTick()`: 226 kare, `sokak5-a..d.json` (telefon yalnız a ve b), son kare `sokak5-son.webp`. `SBIT=3.45`, `#kapi` yüksekliği 545svh; biri değişirse öbürü de değişmeli.
- Geçiş: `anasayfa.js` içinde `logoyaCiz()`; tabeladaki logonun yeri `sokak-veri.js` içindeki `LOG`.
- Footer geçişte `#altsar` içinde CSS sticky ile durur; JS ile transform verilirse zıplıyor.
- Footer: `#alt`, çizen `src/scripts/su.js` (WebGL). Yansıma hazır resim değil, canlı hesaplanır. Logo `logo-isik.svg`, arkadaki ışıklar `gold-yeni.webp`den bulanıklaştırılır.
- Fatih'in footer kararı: yansımalı büyük DOST, suda YAZILIM yazısı (`yazi-yazilim.svg`, `kol.yazi`); önce DOST yansır, sonra su dalgalanıp YAZILIM olur, tıklayınca `/yazilim`. İstemedikleri: üstte boşluk, suda cetvel gibi çizgiler, göz alan beyaz logo.
- Adamın bacakları ve paltonun altı 143. kareden sonra yeniden yapıldı (`araclar/sokak/bacak.py`, `yaz.py`).
- `araclar/sokak/`: kareleri üreten betikler (ham kareler repoda yok).

## Telefon
- Footer yansıması telefonda hazır film: `src/scripts/su-tel.js`, `su-tel-0/1.webp`, `su-tel-1.mp4` (DOST'tan YAZILIM'a), `su-tel-2.mp4` (döngü). Çizen `araclar/acilis/su/s.html`. Bilgisayarda `su.js` sürüyor.
- Bir resim tam inip çözülmeden gösterilmez (`hazir()`), yoksa yavaş internette ekran siyah kalıyor. Denerken yavaş internetle ve sayfa açılır açılmaz kaydırarak dene.
- `araclar/olcum.js` yalnız önizlemede: telefonda açılış geçişinin hızını ekrana yazar. Siteye koyma.
- Telefonda açılış kaydırmayla çizilmez, hazır filmler kendisi oynar: `src/scripts/acilis-tel.js`, `acilis-tel-0..3.mp4` (kapı, uçuş, kasaya çıkış, kasa ışıkları). Canlı çizim, katman ve tuval denendi, Fatih'in telefonunda hepsi kastı. Filmler `araclar/acilis/ren.py` ile üretilir.
- Dik maketin net çizimi bekleniyor (kareler gelince `araclar/telefon-maket.py`). O zamana kadar önizlemede `ara` dalı var: bilgisayar karelerinden kesilmiş net kareler.
- Boş kaydırma olmasın: her bölüm en çok 0,2 ekran boyu durur. Bölüm boyu ya da zamanlama değişirse yeniden ölç.
- Maket telefonda ayrı, dik çekim: `cikis-dik` (112 kare), `inis-dik` (84 kare), `plan-dik.webp`, `src/scripts/dik-veri.js`. Kareler Fatih'in bilgisayarında çizilir: Masaüstü/dukkan-foto-duzenlenen/telefon-cizim/BASLAT.bat (son-cizim içindeki dost-dukkan.blend'i kullanır). Sonra `python3 araclar/telefon-maket.py <kareler>`.
- Sokak filminin telefon kareleri: `python3 araclar/telefon.py` (`sokak5-t1..t4`).
- Sahne boyu `--eh` (100lvh), JS'te `EH`; `CUB` adres çubuğunun payı. Sahnelerde `innerHeight` ya da `svh` kullanma, altta boşluk kalır.
- Canvas `filter` kullanma: iPhone'da çalışmaz (gölge `shadowBlur` ile, footer ışığı hazır `gold-isik.webp`).

## Sistem (30 Aralık; eski adı Bilgisayarlar/Fiyatlar, `#fiyatlar` hâlâ `#sistem`e gider)
- Fatih'in isteği: giriş "patlamayla" açılsın, ortada kasa, parçalar etrafında, hepsi tek ekranda (kaydırmadan) görünsün, tıklayınca parçanın detayı açılsın, fiyat yazsın. Altına internet hızı, ping gelecek.
- `src/components/Sistem.astro` (parça listesi `P`), `src/scripts/sistem.js` (`patlat`, `tur` Gold/VIP geçişi, `detay`, altta kişi-saat hesabı), `src/styles/sistem.css` (parça yerleri `--x --y --w`, telefonda ayrı). Sayılar `src/data/home.ts` `RIGS`ten gelir.
- İlk sürüm (parçalar vitrin gibi yan yana) "zayıf" bulundu; Fatih üç taslaktan 1'i, donmuş patlamayı seçti: arkada ateş ve duman (`pat-zemin-*`), eğik kasa, farklı uzaklıkta parçalar, bulanık yakın camlar. Fareyle derinlik kayması `data-d` ile.
- Görseller `pat-*.webp`: ChatGPT ile kafenin gerçek kasa fotoğrafları örnek verilerek üretildi, `araclar/sistem/parca.py` ayırır ve ortak parçaların mavi ışıklı VIP halini yapar. Kapalı (`kasa-`) ve boş (`bos-`) kasa patlama anında yer değiştirir. Resimler tembel yüklenir, ana sayfayı ağırlaştırmaz.
- Patlama kaydırmayla ilerler (Fatih istedi, 30 Aralık): sayfa kapalı kasayla açılır, aşağı indikçe patlar, yukarı çıkınca toplanır. `#sisyol` yapışık sahne, `sistem.js` `ciz()`: `g` kaydırma, `m` Gold/VIP geçişi.
- Kıvılcım tuvali 1,7 saniye çizilir, sonra durur.
- Alt bölümler (`SistemAlt.astro`, `sistem-alt.js`, `sistem-alt.css`, sahneler `alt-*.webp`, `araclar/sistem/alt.py`): **internet** (kaydırdıkça ışık kabloda ilerler, 1000/200 Mbps artar), **ping** (aynı sahnede yakınlaşma; `src/data/home.ts` `PING` boşken gizli, örnek sayıyla denendi), **kaç para tutar** (kişi kadar masa yanar, VIP'te beyaz kasalar; varsayılan "Sınırsız": kafede süre seçmek zorunlu değil, istedikleri kadar oturup kalkarken ödüyorlar, saat seçimi yalnız hesap için), **PlayStation** (koltuklar Fatih'in fotoğrafından; oda ve ekran temsili). `PS_UCRET` boşken "Ücretini sor".
- Geçişler (Fatih istedi): bölümler alttan kaymaz, üst üste durur ve bir öncekinin içinden çıkar. Patlama → kamera kasaya dalar → kasanın arkası (internet) → fişten kablonun içine girilir, 1 ve 0'lardan tünel (`.tun`, `alt-rakam.webp` dört kez iç içe, `araclar/sistem/rakam.py`; dönmez, kendi kendine akmaz, kaydırınca toplam 3 kat yaklaşır, akan yalnız ışıktır: `alt-nabiz.webp`. Işık tellerinden dönen tünel Fatih'in midesini bulandırdı) → tünelin ucunda salon küçük başlar, büyür, masalar yanar (ilk denemede burada ateş patlıyordu, Fatih "içine girmiş gibi olmuyoruz" dedi) → masalar söner → televizyon açılır. Yükseklikler css'te, oranlar `sistem.js` (DUR, CIK) ve `sistem-alt.js` (G1, YOL, D1, C1, D2, C2) içinde; ikisi birlikte değişmeli. Telefonda masalar uzun olduğu için (`.uzun`) PlayStation normal akar.
- 31 Aralık: 1 ve 0 tünelini Fatih onayladı ("rahat oldu"), canlıda. Babasına gösterecek, genel görüşü bekleniyor.
- Eksik: ping sayıları ve PlayStation ücreti (Fatih verecek).

## Yemek
- Ana sayfada `#mutfak` sahnesi (`mutfakTick`): tost katman katman açılır, alttaki düğmeler katmanları değiştirir. Katman görselleri `tost-*.webp` (ChatGPT ile üretildi, gerçek fotoğraf değil). `#yemek` sayfası (30 Aralık, ikinci tasarım; ilk sade liste "o kadar şaşalı sayfalara bunu mu yakıştırdın" diye reddedildi): ilk ekranda tam ekran tost fotoğrafı, kaydırınca bıçak ekranı çapraz keser, iki yarı ayrılır, arada kaşar uzayıp kopar (`#yemyol`, `--k`, `src/scripts/yemek.js`; kaşar WebGL, tuval yarıların altında). Arkasından yemekler: bilgisayarda sahne yerinde kalır, her .38 ekranlık kaydırmada (ya da alttaki küçük resimli ada basınca) sıradaki yemek yandan kayarak gelir; kaşar yalnız açılışta çıkar (Fatih istedi). Telefonda alt alta. En sonda içecek (`Yanina.astro`, `yanina.css`): açılışla aynı masada tek gerçekçi fotoğraf, tostun yanında buzlu kola ve cips paketi (`yemek-kola.webp`). Bilgisayarda aynı yapışık sahnenin son adımı (`.masada`): patates çekilir, fotoğraf yerinde belirir; telefonda listenin altında. Beğenilmeyenler: dolap/raf fotoğrafı, tostlarla aynı sahne, düz zeminde dökülen ürünler, mavi-turuncu kapılar, çapraz şeritler, masaya tek tek dizilen kesilmiş ürünler (kolaj gibi durdu; Fatih gerçekçi istiyor). Beş yemek Fatih'in gerçek fotoğraflarının ChatGPT ile netleştirilmiş hâli (aynı yemek, aynı dizilim); kola fotoğrafı ChatGPT ile üretildi, markasız. Siyah zeminden `araclar/tost/tabak.py` ayırır. Gramlar yalnız ana sayfada. Bilgiler `src/data/yemek.ts`; `fiyat` boşken görünmez.
- Teknik destek kaldırıldı (`/teknik` ana sayfaya yönlenir).

## Fatih'in tercihleri
- Sıra: önce her sayfanın içi (tasarım), sonra detay sayfaları, en son içerikler (fiyat, oyun adları, yazılar). "Fiyatlar" menüde "Bilgisayarlar" oldu; o sayfa Kafe'yi içine alacak (Gold ile VIP farkı yan yana).
- Türkçe, kısa, sade anlat. Büyük değişiklikte önce öner, adım adım git.
- Küçük düzeltme isteyince yalnız onu değiştir, bütün resmi yeniden üretme.
- Sürekli çizilen tuval (canvas) koyma: Fatih'in bilgisayarında kaydırma her başladığında 0,26 saniye takılmaya yol açtı. Buhar, kıvılcım gibi süsleri CSS ile yap, tuvali işi bitince durdur.
- Bir resmi değiştirirken dosyaya yeni ad ver: aynı adla kalırsa Chrome eskisini göstermeye devam ediyor.
- Kaydırırken boş bekleme olmasın. Yapay duran, çöl gibi sarı resim olmasın.
- Bitti demeden önce sayfaya kendi Chrome'unda bak.
- Yeni bir şeyi önce sohbetteki önizleme sayfasında göster: siteyi oraya alırsın, Fatih kendi gezip kullanır (`npm run build && python3 araclar/onizleme.py <klasör> oyunlar`, sonra klasör önizleme sayfasına konur). Video istemiyor. O onaylamadan canlıya gönderme.
- Her şeyi önce "bunu kim, hangi cihazda, niye kullanacak?" diye düşün; telefonda işe yaramayanı telefona koyma.
- Flow kredisi harcamadan önce her seferinde sor.
- Güvenlik kameraları, müşteri yüzleri siteye girmez.

## Sırada
1. İçerikler ve yazılar (Fatih "içeriklere geleceğiz" dedi). Doğrulanacaklar: 500 mü 130 mu oyun, VIP kasanın parçaları, PlayStation ücreti, yemek fiyatları ve malzemeleri.
2. Gerçek telefonda deneme.
3. VIP videosunun kalitesi, Yazılım/Kafe/Projeler sayfalarının yeni görünüme uydurulması, www.dostkafe.com alan adı.

## Oyunlar ve öbür sayfalar (29 Aralık 2026)
- Oyunlar sayfası (Fatih üç tasarımdan seçti, 30 Aralık): iki ekran. İlki **kırık cam**: ana sayfada okçunun kırdığı camın dört büyük parçası (FPS, MOBA, Yarış, Futbol), her birinde türün resmi ve bilindik oyunları, çatlaklarda uçuşan kırıklar. Üstüne gelinen parça aydınlanır, öbürleri kararır; parçalar fareyle farklı derinlikte kayar; sayfa açılınca okun vurduğu yerden fırlayıp yerine oturur. Telefonda alt alta dört parça, hep aydınlık, dokununca bir şey olmaz. **Telefonda ve tablette aim yok** (`pointer:coarse`; Fatih: "adam telefonda aim training'i ne yapsın"): cam dağılmaz, tek ekran, altta "Elini ısıt" yerine WhatsApp'a giden "Oyununu sor", sonra footer. Parçalar tıklanmaz ve bir yere gitmez (30 Aralık): tıklayınca büyüyüp o türün bütün oyunlarını açan hâli denendi (6c56543), Fatih "göstermesine gerek yok" dedi. Menü gibi durmasın diye el imleci ve sarıya dönen başlık yok. Yalnız en çok oynanan oyunlar yazılacak, hepsi değil; adları ve türleri Fatih'le gözden geçirilecek (LoL kafede var mı sorulacak; Mount & Blade ile Age of Empires MOBA olmadığı için çıktı). Dosyalar: `src/components/KirikCam.astro` (parçaların kesimi, yüzdeyle), `src/scripts/oyunlar.js`, `anasayfa.css` içinde `.cam4`; oyunlar `GECE` (`src/data/home.ts`); resimler `cam-*.webp` (`-k` küçüğü). En altta "ve 500+ oyun daha". İkincisi Dost masası ve aim (`#aim`, `src/scripts/nisan.js`): camın arkasında durur. `#oyperde` içinde cam ile masa üst üste yapışıktır; .7 ekranlık kaydırmada (telefonda .6) cam dağılıp kenarlara uçar (`--p`), masa yaklaşıp aydınlanır. Aim'in yeri artık `gece.masaya()` ile bulunur, `scrollIntoView` yapışık bölümde işe yaramaz. Cam kapalıyken aim çizilmez (`nisan.uyku`). Elenenler: yan yana dört dar şerit, 24 ekranlık duvar, dev oyun isimleri, kaydırarak tek tek tam ekran ("aynı şeyi 4-5 kere söylüyor"), tek ekranda kendi kendine değişen resim ("kimse anlamaz"). En sonda kısa hesap bölümü (`#hesap`): "Hesabın yok mu? Biz veriyoruz." (Fatih: hesapsız oynanan oyunlar da var, giriş kodu gelmiyor.) Turnuva artık yapılmıyor, bölüm açma. Buraya oyun dışında bilgi (hız, fiyat, masa) yazılmayacak. Resimler: `araclar/oyunlar/`; salon ve hedef: `araclar/aim/` (`pip install bpy`).
- `gizli` adı yalnız `anasayfa.js`in ekran dışındaki sahneleri kapatması için. Ekran okuyucu yazılarında `okur` kullan: 29 Aralık'ta ikisi aynı adı alınca ana sayfanın sahneleri çöktü, sayfa en alta atladı. Oyunlar'a dokununca ana sayfayı da baştan sona kaydırıp dene.
- Aim başlayınca sayfa kilitlenir (kaydırma çubuğu dahil, `html.nisanda`); bilgisayarda çıkış Esc ile, sonuç ekranı da kilitli kalır. Telefonda "Bırak" düğmesi, sonuçta kaydırma serbest. Test: tur sırasında tekerlek ve tuşlar sayfayı oynatmamalı.
- Beğenmedikleri: düz sarı oda, dört yüzün tek afişte birleşmesi, bilgisayarın içinden çıkan kamera (ana sayfada zaten var), sarı bant, bütün oyunların listesi.
- Oyun adları kafenin 2024 Steam listesinden doğrulandı (bilgisayarındaki `Projects\\dostkafe\\src\\data\\oyunlar.json`). Valorant Steam'de değil; LoL sorulacak.
- Öbür sayfalar `layouts/Sayfa.astro` + `styles/sayfa.css` + `scripts/sayfa.js` kullanır; menü `components/Ust.astro`, alt bölüm `components/Alt.astro` ana sayfayla ortaktır. Eski görünümün dosyaları silindi.
- Yazılım'ın kapağı footer'ın tersidir (`#ters`): üstte YAZILIM, suda DOST. Telefondaki resmi `ters-tel.webp` (`araclar/acilis/su/s.html?ters=1`).
- /hakkimizda ve /iletisim ana sayfadaki bölümlere yönlenir. `/#masa`, `/#masa-vip`, `/#masa-arka` doğrudan masa seçimine iner.
- Yazılar `src/content/blog`, işler `src/content/projeler`. "Yaz turnuvası" yazısı taslak: gerçek sonuç ve fotoğraf yok.
- Fatih'e sorulacak: logo ve menü işinde eski "12 şablon, 3 hafta, 5 dakika" rakamları doğrulanmadığı için gösterilmiyor.

## Footer geçişi (30 Aralık)
- Ana sayfada sokaktaki tabela footer'ın logosu olur. Öbür bütün sayfalarda aynı işi köşedeki DOST logosu yapar: `src/scripts/gecis.js` (`#uclogo`), biçimi `anasayfa.css` içinde `body.gec`. Sayfanın son ekranı yerinde durur, sayfa uzamaz.
- Yeni sınıf adı koymadan önce bütün css'lerde ara (`.yan_` Oyunlar'da, `.spr/.pr` anasayfa.css'te vardı). Footer'ın adlarını da kullanma (`.yz .ik .kf .dg .al .lg .sat`): Bilgisayarlar'daki `.yz` footer menüsünü üst üste bindirmişti, adı `.pcy` oldu.
- Sınıf ve dosya adlarında `rkm`, `reklam`, `ad-`, `banner` gibi adlar kullanma: Fatih'in Chrome'undaki reklam engelleyici `.rkm` adlı rakam katmanını gizledi (31 Aralık), kafenin müşterilerinde de gizlenirdi. Bir şey yalnız onda görünmüyorsa önce `display:none` olmuş mu diye bak.

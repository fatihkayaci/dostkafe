---
title: "Sophram"
category: Web
status: live
summary: "Restoranlar için sipariş, mutfak ve kasa sistemi. Garson yazar, mutfak aynı anda görür."
stack: ".NET 9 · React 19 · SignalR · PostgreSQL"
order: 1
featured: true
cover: "/assets/sophram-site.webp"
coverAlt: "Sophram’ın sitesi: Mutfak yoğun, sistem sakin"
demo: "https://bill.fatihkayaci.com"
facts:
  - { label: "Durum", value: "Yayında, geliştirme sürüyor" }
  - { label: "Tür", value: "Web uygulaması" }
  - { label: "Teknoloji", value: ".NET 9 ve React 19" }
  - { label: "Bizim işimiz", value: "Baştan sona hepsi" }
features:
  - "Sipariş mutfağa anında düşer"
  - "Masalar canlı görünür: dolu, boş, hesabı açık"
  - "Garson, mutfak, kasa ve yönetici için ayrı ekran"
  - "Açık ve koyu renk"
tech:
  - { name: ".NET 9, CQRS ve MediatR", role: "Sunucu" }
  - { name: "React 19", role: "Ekranlar" }
  - { name: "SignalR", role: "Anlık iletişim" }
  - { name: "PostgreSQL", role: "Veritabanı" }
  - { name: "xUnit, Moq ve k6", role: "Testler" }
  - { name: "Docker ve GitHub Actions", role: "Yayına alma" }
screens:
  - { caption: "Yöneticinin masa ekranı", src: "/assets/projects/restaurant-bill/Masalar.png" }
  - { caption: "Kasa ekranı", src: "/assets/projects/restaurant-bill/4.png" }
  - { caption: "Mutfak ekranı", src: "/assets/projects/restaurant-bill/3-light.png" }
  - { caption: "Garson ekranı", src: "/assets/projects/restaurant-bill/2.png" }
  - { caption: "Garson ekranı, açık renk", src: "/assets/projects/restaurant-bill/2-light.png" }
resultNote: "100 kişi aynı anda girince"
results:
  - { value: "%0", label: "Hata. 100 kişi aynı anda bağlıyken tek istek bile boşa gitmedi." }
  - { value: "1,46 sn", label: "Yanıt süresi. İyileştirmeden önce 2,95 saniyeydi (p95)." }
  - { value: "4 ekran", label: "Yönetici, garson, mutfak ve kasa; herkes yalnız kendi işini görür." }
---

Kalabalık bir akşam düşün: garson siparişi kâğıda yazar, kâğıt mutfağa gider, biri kaybolur, kasa hesabı ayrıca sorar. Sophram’ı bu yolu kısaltmak için yazdık.

Garson siparişi kendi ekranından girer. Mutfak anında görür, mutfakta olan biten de garsonun ekranına düşer. Kasa masayı açtığında hesap zaten oradadır.

## Kalabalıkta denedik

Sahte bir kalabalık kurup sistemi zorladık: 100 kişi aynı anda bağlandı. Hata çıkmadı ama yanıtlar yavaşladı. Nerede takıldığını bulduk, sunucuyu 2 vCPU ve 4 GB belleğe taşıdık, süre yarıya indi.

Bu denemeyi nasıl yaptığımızı [blogda ayrıca anlattık](/blog/sophram-100-kisi).

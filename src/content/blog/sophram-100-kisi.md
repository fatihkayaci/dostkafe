---
title: "Sophram’ı 100 kişiyle nasıl denedik?"
description: "Restoran sistemimizi sahte bir kalabalıkla sıkıştırdık, nerede tıkandığını bulduk."
date: 2026-12-29
category: Yazılım
cover: "/assets/sophram-site.webp"
coverAlt: "Sophram’ın sitesi: Mutfak yoğun, sistem sakin"
sira: 7
dugme: { yazi: "Sophram’ı incele", adres: "/projeler/restaurant-bill" }
---

Bir program tek kişiyle hep hızlıdır. Asıl soru, cuma akşamı herkes aynı anda girince ne olacağı. Sophram’da bunu müşteri değil biz görelim istedik.

## Sahte kalabalık

k6 adlı araçla üç deneme kurduk:

- **Duman testi:** Bir iki kişi. Her şey çalışıyor mu?
- **Yük testi:** Beklenen kalabalık. Rahat mı?
- **Zorlama testi:** 100 kişi aynı anda. Nerede tıkanıyor?

## Ne çıktı?

100 kişide hata sıfırdı. Ama yanıtlar yavaştı: her 100 istekten 95’i 2,95 saniyenin altında dönüyordu. Yazılımcılar buna p95 der. Ortalamaya bakmaz, çünkü ortalama en çok bekleyen kişiyi gizler.

Tıkanan yer kod değil, sunucunun gücüydü. 2 vCPU ve 4 GB belleğe geçtik, aynı denemeyi yeniden çalıştırdık.

| | Önce | Sonra |
|---|---|---|
| p95 yanıt süresi | 2,95 sn | 1,46 sn |
| Hata | %0 | %0 |

## Buradan ne çıkardık?

Ölçmeden iyileştirmeye kalkma. Tahminle kodu değiştirseydik günler giderdi, sorun da yerinde dururdu. Önce ölç, sonra dokun.

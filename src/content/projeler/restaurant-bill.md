---
title: "RestaurantBill"
category: Web
status: live
summary: "Restoranlar için POS ve mutfak ekranı sistemi; SignalR ile gerçek zamanlı senkronizasyon."
stack: ".NET 9 · React 19 · SignalR · PostgreSQL"
order: 1
featured: true
cover: "/assets/projects/restaurant-bill/Masalar.png"
coverAlt: "RestaurantBill — Masa Yönetimi (Admin)"
demo: "https://bill.fatihkayaci.com"
facts:
  - { label: "Durum", value: "Canlı · Geliştirme devam ediyor" }
  - { label: "Kategori", value: "Web Uygulaması" }
  - { label: "Teknoloji", value: ".NET 9 / React 19" }
  - { label: "Rolümüz", value: "Uçtan Uca Geliştirme" }
features:
  - "Gerçek Zamanlı Senkronizasyon (SignalR)"
  - "JWT Rol Bazlı Yetkilendirme (Admin, Garson, Mutfak, Kasa)"
  - "CQRS / MediatR Mimarisi"
  - "FluentValidation + Pipeline Behavior"
  - "Result Pattern ile Hata Yönetimi"
  - "Docker Compose ile Containerization"
  - "GitHub Actions CI/CD"
  - "xUnit & Moq ile Domain Testleri"
tech:
  - { name: ".NET 9", role: "Uygulama çatısı" }
  - { name: "CQRS/MediatR", role: "Mimari desen" }
  - { name: "SignalR", role: "Gerçek zamanlı iletişim" }
  - { name: "PostgreSQL", role: "Veritabanı" }
  - { name: "React 19", role: "Arayüz" }
  - { name: "Docker", role: "Dağıtım" }
screens:
  - { caption: "Masa Yönetimi (Admin)", src: "/assets/projects/restaurant-bill/Masalar.png" }
  - { caption: "Kasa / POS Ekranı", src: "/assets/projects/restaurant-bill/4.png" }
  - { caption: "Mutfak Ekranı (KDS)", src: "/assets/projects/restaurant-bill/3-light.png" }
  - { caption: "Garson Paneli", src: "/assets/projects/restaurant-bill/2.png" }
  - { caption: "Garson Paneli (Açık Tema)", src: "/assets/projects/restaurant-bill/2-light.png" }
resultNote: "k6 yük testleriyle doğrulanmış, canlı ortamda kullanılan bir sistem."
results:
  - { value: "%0", label: "Hata oranı (100 eşzamanlı kullanıcı)" }
  - { value: "%50", label: "p(95) süresinde iyileşme" }
  - { value: "4", label: "Rol bazlı yetkilendirme" }
---

Restoranlar için sıfırdan tasarladığım uçtan uca POS ve mutfak ekranı (KDS) sistemi; SignalR ile gerçek zamanlı senkronizasyon, k6 ile doğrulanmış performans.

RestaurantBill, restoranlar için sıfırdan tasarladığım uçtan uca POS ve mutfak ekranı (KDS) sistemidir. Siparişler SignalR üzerinden mutfak, garson ve kasa ekranları arasında gerçek zamanlı senkronize edilir. k6 ile kurguladığım smoke, load ve stress test senaryolarıyla sistemi 100 eşzamanlı kullanıcıda %0 hata oranıyla doğruladım; kaynak darboğazlarını tespit edip 2 vCPU / 4 GB'a taşıyarak p(95) süresini 2.95 saniyeden 1.46 saniyeye indirdim.

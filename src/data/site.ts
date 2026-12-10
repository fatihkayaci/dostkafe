// Sitenin tamamında kullanılan iletişim, saat ve rakam bilgileri.
// Bir bilgi değişirse sadece burayı güncellemek yeterli.

export const SITE = {
  name: 'Dost Kafe & Yazılım',
  short: 'Dost',
  url: 'https://www.dostkafe.com',
  description:
    "2003'ten beri Tarabya'da internet kafe ve oyun merkezi; web, masaüstü ve oyun tarafında yazılım geliştirme.",
  since: 2003,
  phone: '0530 209 07 32',
  phoneHref: 'tel:+905302090732',
  whatsapp: '905302090732',
  email: 'info@teknikdost.com',
  address: {
    street: 'Çıra Sk. 26/a',
    district: 'Tarabya',
    postalCode: '34457',
    city: 'Sarıyer/İstanbul',
    full: 'Çıra Sk. 26/a, Tarabya, 34457 Sarıyer/İstanbul',
  },
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Tarabya,+%C3%87%C4%B1ra+Sk.+26/a,+34457+Sar%C4%B1yer/%C4%B0stanbul',
  mapsEmbed:
    'https://maps.google.com/maps?q=%C3%87%C4%B1ra+Sk.+26%2Fa%2C+Tarabya%2C+Sar%C4%B1yer%2C+%C4%B0stanbul&z=16&output=embed',
  hours: { open: '11:00', close: '02:00', label: 'Her gün 11.00 – 02.00' },
  // Hesap açıldığında adresi yazmak yeterli; boş olanlar sitede gösterilmez.
  social: {
    instagram: '',
    youtube: '',
    github: '',
    linkedin: '',
  },
};

export const yearsOpen = () => new Date().getFullYear() - SITE.since;

export const whatsappLink = (text = 'Merhaba, bilgi almak istiyorum.') =>
  `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(text)}`;

export const NAV = [
  { href: '/', label: 'Ana Sayfa' },
  { href: '/kafe', label: 'Kafe' },
  { href: '/yazilim', label: 'Yazılım' },
  { href: '/teknik', label: 'Teknik Destek' },
  { href: '/projeler', label: 'Projeler' },
  { href: '/hakkimizda', label: 'Hakkımızda' },
  { href: '/blog', label: 'Blog' },
];

export const TECH = [
  { name: '.NET', icon: '/assets/software-icons/06_dotnet.png' },
  { name: 'C#', icon: '/assets/software-icons/07_csharp.png' },
  { name: 'ASP.NET Core', icon: '/assets/software-icons/08_aspnet_core.png' },
  { name: 'React', icon: '/assets/software-icons/09_react.png' },
  { name: 'Next.js', icon: '/assets/software-icons/10_nextjs.png' },
  { name: 'Node.js', icon: '/assets/software-icons/11_nodejs.png' },
  { name: 'SQL Server', icon: '/assets/software-icons/12_sql_server.png' },
  { name: 'PostgreSQL', icon: '/assets/software-icons/13_postgresql.png' },
  { name: 'AWS', icon: '/assets/software-icons/14_aws.png' },
  { name: 'Docker', icon: '/assets/software-icons/15_docker.png' },
];

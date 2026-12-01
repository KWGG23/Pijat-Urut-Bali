import React, { useState, useEffect } from 'react';
import {
  Clock,
  MapPin,
  Phone,
  CheckCircle2,
  Heart,
  ShieldCheck,
  UserCheck,
  Calendar,
  ArrowRight,
  Menu,
  X,
  Plus,
  Trash2,
  MessageCircle,
  Leaf,
  Award,
  Info,
  Compass
} from 'lucide-react';
import ServiceAreaMap from './components/ServiceAreaMap';

// Data Katalog Layanan
const SERVICES_DATA = [
  {
    id: 'full-body',
    category: 'Paket Utama',
    title: 'Full Body Massage',
    subtitle: 'Pijat urat seluruh tubuh khas Bali',
    duration: '1 jam',
    price: 225000,
    priceFormatted: 'Rp 225.000',
    badge: 'Paling diminati',
    description:
      'Teknik pijat urat tradisional Bali menyeluruh dari ujung kaki hingga kepala untuk melancarkan peredaran darah, mengurai otot kaku, dan mengembalikan kebugaran tubuh.',
    image:
      'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=900&q=80',
    highlights: ['Minyak aromaterapi hangat', 'Fokus titik urat & otot', 'Relaksasi total']
  },
  {
    id: 'pijat-lulur',
    category: 'Paket Utama',
    title: 'Pijat + Lulur',
    subtitle: 'Kombinasi pijat urat & perawatan kulit',
    duration: '1,5 jam',
    price: 350000,
    priceFormatted: 'Rp 350.000',
    badge: 'Paket lengkap',
    description:
      'Perpaduan pijat urat seluruh tubuh selama 1 jam dilanjutkan dengan lulur tradisional untuk mengangkat sel kulit mati dan membuat kulit terasa halus.',
    image:
      'https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&w=900&q=80',
    highlights: ['Pijat seluruh badan', 'Lulur tradisional', 'Kulit cerah & wangi']
  },
  {
    id: 'pregnancy-massage',
    category: 'Perawatan Khusus',
    title: 'Pregnancy Massage / Scrub',
    subtitle: 'Pijat lembut & scrub khusus ibu hamil',
    duration: '1,5 jam',
    price: 150000,
    priceFormatted: 'Rp 150.000',
    badge: 'Khusus ibu hamil',
    description:
      'Teknik pijatan lembut dengan posisi yang aman dan nyaman khusus bagi ibu hamil untuk meredakan pegal di area pinggang, punggung, serta mengurangi ketegangan.',
    image:
      'https://images.unsplash.com/photo-1519823551278-64ac92734fb1?auto=format&fit=crop&w=900&q=80',
    highlights: ['Tekanan lembut & aman', 'Meredakan pegal pinggang', 'Menenangkan pikiran']
  },
  {
    id: 'lulur-tradisional',
    category: 'Perawatan Tubuh',
    title: 'Lulur Tradisional',
    subtitle: 'Body scrub tradisional alami',
    duration: '30 menit',
    price: 150000,
    priceFormatted: 'Rp 150.000',
    badge: 'Body Scrub',
    description:
      'Perawatan scrub seluruh tubuh menggunakan lulur tradisional berkualitas untuk membersihkan kotoran, mencerahkan kulit kusam, dan memberikan aroma menenangkan.',
    image:
      'https://images.unsplash.com/photo-1600334129128-685c5582fd35?auto=format&fit=crop&w=900&q=80',
    highlights: ['Lulur tradisional pilihan', 'Mengangkat sel kulit mati', 'Melembapkan kulit']
  },
  {
    id: 'back-massage-1jam',
    category: 'Perawatan Spesifik',
    title: 'Back Massage (Pijat Punggung)',
    subtitle: 'Fokus punggung, bahu & leher',
    duration: '1 jam',
    price: 175000,
    priceFormatted: 'Rp 175.000',
    badge: 'Durasi 1 jam',
    description:
      'Penanganan intensif selama 1 jam penuh pada area punggung, belikat, bahu, dan leher yang sering mengalami ketegangan akibat aktivitas kerja atau duduk terlalu lama.',
    image:
      'https://images.unsplash.com/photo-1519824145371-296894a0daa9?auto=format&fit=crop&w=900&q=80',
    highlights: ['Mengurai otot belikat', 'Meredakan pegal bahu', 'Durasi lebih tuntas']
  },
  {
    id: 'back-massage-30m',
    category: 'Perawatan Spesifik',
    title: 'Back Massage (Pijat Punggung)',
    subtitle: 'Fokus punggung, bahu & leher',
    duration: '30 menit',
    price: 150000,
    priceFormatted: 'Rp 150.000',
    badge: 'Durasi 30 menit',
    description:
      'Sesi singkat namun efektif untuk melemaskan urat tegang di area punggung dan bahu bagian atas saat waktu Anda terbatas.',
    image:
      'https://images.unsplash.com/photo-1519824145371-296894a0daa9?auto=format&fit=crop&w=900&q=80',
    highlights: ['Cepat & efektif', 'Fokus punggung & leher', 'Praktis di rumah']
  },
  {
    id: 'reflexi-kaki',
    category: 'Perawatan Spesifik',
    title: 'Reflexi Kaki',
    subtitle: 'Pijat titik saraf telapak & betis',
    duration: '30 menit',
    price: 90000,
    priceFormatted: 'Rp 90.000',
    badge: 'Segar kembali',
    description:
      'Penekanan titik-titik refleksi pada telapak kaki hingga betis untuk melancarkan aliran darah, menghilangkan rasa berat pada kaki, dan memulihkan energi.',
    image:
      'https://images.unsplash.com/photo-1519415510236-718bdfcd89c8?auto=format&fit=crop&w=900&q=80',
    highlights: ['Titik akupresur kaki', 'Mengurangi kaki pegal', 'Melancarkan sirkulasi']
  },
  {
    id: 'totok-wajah',
    category: 'Perawatan Ekspres',
    title: 'Totok Wajah',
    subtitle: 'Akupresur wajah & relaksasi',
    duration: '30 menit',
    price: 75000,
    priceFormatted: 'Rp 75.000',
    badge: 'Wajah segar',
    description:
      'Pijatan lembut pada titik meridian wajah untuk melancarkan peredaran darah, meredakan ketegangan otot wajah, mengurangi pusing, dan membuat wajah tampak segar.',
    image:
      'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=900&q=80',
    highlights: ['Melancarkan sirkulasi wajah', 'Meredakan pusing ringan', 'Kulit tampak cerah']
  },
  {
    id: 'pijat-kepala',
    category: 'Perawatan Ekspres',
    title: 'Pijat Kepala',
    subtitle: 'Relaksasi kulit kepala, pelipis & tengkuk',
    duration: '30 menit',
    price: 75000,
    priceFormatted: 'Rp 75.000',
    badge: 'Anti stres',
    description:
      'Pijatan menenangkan di area kulit kepala, pelipis, dan tengkuk untuk membantu meredakan migrain, stres pikiran, dan meningkatkan kualitas tidur Anda.',
    image:
      'https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&w=900&q=80',
    highlights: ['Meredakan sakit kepala', 'Mengurangi stres', 'Tidur lebih nyenyak']
  },
  {
    id: 'kerokan',
    category: 'Perawatan Ekspres',
    title: 'Kerokan',
    subtitle: 'Terapi tradisional masuk angin',
    duration: '30 menit',
    price: 75000,
    priceFormatted: 'Rp 75.000',
    badge: 'Tradisional',
    description:
      'Terapi kerokan tradisional menggunakan minyak hangat untuk membantu mengeluarkan angin, menghangatkan badan meriang, dan membuat tubuh terasa lega.',
    image:
      'https://images.unsplash.com/photo-1600334089648-b0d9d3028eb2?auto=format&fit=crop&w=900&q=80',
    highlights: ['Minyak hangat khusus', 'Mengatasi masuk angin', 'Badan terasa enteng']
  }
];

type ServiceItem = (typeof SERVICES_DATA)[number];
type PackageItem = ServiceItem & { qty: number };

// Signature: Ornamen Bunga Kamboja (Frangipani) SVG garis halus
const FrangipaniMotif = ({ className = 'w-8 h-8' }) => (
  <svg
    viewBox="0 0 100 100"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <g opacity="0.92">
      <path
        d="M50 50 C42 25, 58 10, 65 25 C72 40, 58 48, 50 50 Z"
        fill="#F7F4EE"
        stroke="#B8733B"
        strokeWidth="1.5"
      />
      <path
        d="M50 50 C75 42, 90 58, 75 65 C60 72, 52 58, 50 50 Z"
        fill="#F7F4EE"
        stroke="#B8733B"
        strokeWidth="1.5"
      />
      <path
        d="M50 50 C58 75, 42 90, 35 75 C28 60, 42 52, 50 50 Z"
        fill="#F7F4EE"
        stroke="#B8733B"
        strokeWidth="1.5"
      />
      <path
        d="M50 50 C25 58, 10 42, 25 35 C40 28, 48 42, 50 50 Z"
        fill="#F7F4EE"
        stroke="#B8733B"
        strokeWidth="1.5"
      />
      <path
        d="M50 50 C30 30, 35 12, 48 20 C60 28, 54 44, 50 50 Z"
        fill="#FDFBF7"
        stroke="#B8733B"
        strokeWidth="1.5"
      />
      <circle cx="50" cy="50" r="6.5" fill="#D49A45" />
    </g>
  </svg>
);

export default function App() {
  const [activePage, setActivePage] = useState('profil'); // 'profil' | 'katalog' | 'kontak'
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('Semua');
  const [selectedPackages, setSelectedPackages] = useState<PackageItem[]>([]);
  const [drawerOpen, setDrawerOpen] = useState(false);

  // State untuk Form Pemesanan di halaman Alamat & Kontak
  const [bookingForm, setBookingForm] = useState({
    customerName: '',
    selectedServiceId: 'full-body',
    date: '',
    time: '',
    address: '',
    notes: ''
  });

  // Scroll ke atas dan perbarui judul halaman saat berpindah tab
  useEffect(() => {
    const titles: Record<string, string> = {
      profil: 'Swastika Pijat Solo — Pijat Urat Bali, Lulur Bali & Terapi Khusus Wanita',
      katalog: 'Katalog Layanan & Harga Lulur Bali — Swastika Pijat Solo',
      kontak: 'Alamat, Area Layanan Solo & Kontak — Swastika Pijat Solo'
    };
    document.title = titles[activePage] || titles.profil;
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setMobileMenuOpen(false);
  }, [activePage]);

  // Nomor WhatsApp terapis
  const THERAPIST_WA_NUMBER = '62895365321606';

  const formatRupiah = (number: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0
    }).format(number);
  };

  // Tambah layanan ke daftar pilihan paket
  const handleAddPackage = (service: ServiceItem) => {
    setSelectedPackages((prev) => {
      const exists = prev.find((item) => item.id === service.id);
      if (exists) {
        return prev.map((item) =>
          item.id === service.id ? { ...item, qty: item.qty + 1 } : item
        );
      }
      return [...prev, { ...service, qty: 1 }];
    });
    setDrawerOpen(true);
  };

  const handleRemovePackage = (id: string) => {
    setSelectedPackages((prev) => prev.filter((item) => item.id !== id));
  };

  const totalSelectedPrice = selectedPackages.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );

  const totalPackageCount = selectedPackages.reduce((sum, item) => sum + item.qty, 0);

  // Booking langsung 1 layanan via WhatsApp
  const handleDirectWhatsAppBooking = (service: ServiceItem) => {
    const message = `Halo kak, saya mau pesan layanan *Swastika Pijat Solo*:\n\n• Layanan: *${service.title}*\n• Durasi: ${service.duration}\n• Harga Nett: ${service.priceFormatted}\n\nBoleh info jadwal yang tersedia ya. Terima kasih!`;
    const url = `https://wa.me/${THERAPIST_WA_NUMBER}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
  };

  // Booking dari keranjang pilihan paket
  const handleCartWhatsAppBooking = () => {
    if (selectedPackages.length === 0) return;
    const listText = selectedPackages
      .map(
        (item, idx) =>
          `${idx + 1}. *${item.title}* (${item.duration}) x${item.qty} = ${formatRupiah(
            item.price * item.qty
          )}`
      )
      .join('\n');

    const message = `Halo kak, saya mau booking *Swastika Pijat Solo* dengan rincian ini ya:\n\n${listText}\n\n*Total Harga Nett: ${formatRupiah(
      totalSelectedPrice
    )}*\n\nMohon info ketersediaan jadwalnya ya. Terima kasih!`;
    const url = `https://wa.me/${THERAPIST_WA_NUMBER}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
  };

  // Submit formulir booking lengkap di halaman Alamat & Kontak
  const handleFormSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const chosenService =
      SERVICES_DATA.find((s) => s.id === bookingForm.selectedServiceId) || SERVICES_DATA[0];

    const message = `Halo kak, saya mau buat janji *Swastika Pijat Solo*:\n\n• *Nama Pemesan:* ${
      bookingForm.customerName || '-'
    }\n• *Pilihan Layanan:* ${chosenService.title} (${chosenService.duration} - ${
      chosenService.priceFormatted
    } Nett)\n• *Tanggal & Jam:* ${bookingForm.date || 'Menyesuaikan'} pukul ${
      bookingForm.time || 'Menyesuaikan'
    }\n• *Alamat Panggilan:* ${bookingForm.address || '-'}\n• *Catatan Tambahan:* ${
      bookingForm.notes || 'Tidak ada'
    }\n\nMohon konfirmasinya ya. Terima kasih!`;

    const url = `https://wa.me/${THERAPIST_WA_NUMBER}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
  };

  const categories = [
    'Semua',
    'Paket Utama',
    'Perawatan Khusus',
    'Perawatan Tubuh',
    'Perawatan Spesifik',
    'Perawatan Ekspres'
  ];

  const filteredServices =
    selectedCategory === 'Semua'
      ? SERVICES_DATA
      : SERVICES_DATA.filter((item) => item.category === selectedCategory);

  return (
    <div className="min-h-screen bg-[#F7F4EE] text-[#1F1B16] font-sans-modern selection:bg-[#B8733B] selection:text-white flex flex-col">
      {/* Typography & subtle motion tokens */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@500;600&family=Plus+Jakarta+Sans:wght@400;500;600&display=swap');
        .font-serif-bali {
          font-family: 'Cormorant Garamond', Georgia, serif;
        }
        .font-sans-modern {
          font-family: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif;
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(8px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-page-fade {
          animation: fadeIn 360ms cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }
      `}</style>

      {/* ==================== NAVBAR ==================== */}
      <header className="sticky top-0 z-40 bg-[#F7F4EE]/95 border-b border-[#1F1B16]/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Brand */}
            <button
              onClick={() => setActivePage('profil')}
              className="flex items-center gap-2.5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B8733B]/50 rounded-lg"
            >
              <FrangipaniMotif className="w-9 h-9 shrink-0" />
              <div>
                <span className="block font-serif-bali text-xl font-semibold tracking-[-0.01em] text-[#1F1B16] leading-none">
                  Swastika Pijat Solo
                </span>
                <span className="block text-xs text-[#7B7266] mt-0.5">
                  Terapis panggilan perorangan
                </span>
              </div>
            </button>

            {/* Navigasi Desktop */}
            <nav className="hidden md:flex items-center gap-1">
              {[
                { id: 'profil', label: 'Profil Bisnis' },
                { id: 'katalog', label: 'Katalog & Harga' },
                { id: 'kontak', label: 'Alamat & Kontak' }
              ].map((tab) => {
                const isActive = activePage === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActivePage(tab.id)}
                    className={`h-9 px-4 rounded-lg text-sm font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B8733B]/50 ${
                      isActive
                        ? 'bg-[#EFE9DF] text-[#1F1B16]'
                        : 'text-[#5E554A] hover:text-[#1F1B16] hover:bg-[#EFE9DF]/60'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </nav>

            {/* Aksi Kanan */}
            <div className="hidden md:flex items-center gap-3">
              <button
                onClick={() => setDrawerOpen(true)}
                className="h-9 px-3.5 rounded-lg bg-[#FDFBF7] border border-[#1F1B16]/12 text-[#1F1B16] text-sm font-medium hover:bg-[#EFE9DF] transition-colors duration-150 flex items-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B8733B]/50"
              >
                <span>Pilihan Paket</span>
                {totalPackageCount > 0 && (
                  <span className="text-xs font-medium tabular-nums px-1.5 py-0.5 rounded bg-[#EFE9DF] text-[#5E554A]">
                    {totalPackageCount}
                  </span>
                )}
              </button>

              <button
                onClick={() => setActivePage('kontak')}
                className="h-9 px-4 rounded-lg bg-[#1B3324] hover:bg-[#14271b] text-[#F7F4EE] text-sm font-medium transition-colors duration-150 flex items-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B8733B]/50"
              >
                <Calendar className="w-4 h-4" strokeWidth={1.5} />
                <span>Booking Jadwal</span>
              </button>
            </div>

            {/* Tombol Menu Mobile */}
            <div className="flex items-center gap-2 md:hidden">
              <button
                onClick={() => setDrawerOpen(true)}
                className="h-9 px-3 rounded-lg bg-[#FDFBF7] border border-[#1F1B16]/12 text-[#1F1B16] text-xs font-medium flex items-center gap-1.5"
                aria-label="Pilihan Paket"
              >
                <span>Paket</span>
                {totalPackageCount > 0 && (
                  <span className="tabular-nums text-[#9E5E2B] font-semibold">
                    ({totalPackageCount})
                  </span>
                )}
              </button>
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="w-9 h-9 rounded-lg bg-[#1B3324] text-[#F7F4EE] flex items-center justify-center"
                aria-label="Toggle Menu"
              >
                {mobileMenuOpen ? (
                  <X className="w-4 h-4" strokeWidth={1.5} />
                ) : (
                  <Menu className="w-4 h-4" strokeWidth={1.5} />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Dropdown Menu Mobile */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-[#F7F4EE] border-t border-[#1F1B16]/10 px-4 py-3 space-y-1.5">
            {[
              { id: 'profil', label: 'Profil Bisnis' },
              { id: 'katalog', label: 'Katalog Layanan & Harga' },
              { id: 'kontak', label: 'Alamat & Kontak Booking' }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActivePage(tab.id)}
                className={`w-full text-left px-4 py-2.5 rounded-lg font-medium text-sm transition-colors duration-150 ${
                  activePage === tab.id
                    ? 'bg-[#1B3324] text-[#F7F4EE]'
                    : 'bg-[#FDFBF7] text-[#1F1B16] border border-[#1F1B16]/10'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        )}
      </header>

      {/* ==================== KONTEN UTAMA ==================== */}
      <main className="flex-grow">
        {/* =================================================================
            PAGE 1: PROFIL BISNIS
           ================================================================= */}
        {activePage === 'profil' && (
          <div className="animate-page-fade">
            {/* HERO SECTION */}
            <section className="bg-[#1B3324] text-[#F7F4EE]">
              <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                  {/* Kolom Kiri: Copywriting & CTA */}
                  <div className="lg:col-span-7 space-y-6">
                    <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#23402E] border border-[#F7F4EE]/12 text-xs font-medium text-[#E2A972]">
                      <UserCheck className="w-4 h-4 shrink-0" strokeWidth={1.5} />
                      <span>Women Only · Khusus Pelanggan Wanita</span>
                    </div>

                    <h1 className="font-serif-bali text-4xl sm:text-5xl lg:text-[56px] font-medium leading-[1.06] tracking-[-0.02em] text-[#FDFBF7]">
                      Sentuhan autentik Pijat Urat Bali, langsung di rumah Anda
                    </h1>

                    <p className="text-base sm:text-lg text-[#F7F4EE]/80 max-w-xl leading-relaxed">
                      Nikmati pemulihan otot tanpa perlu keluar rumah. Ditangani langsung oleh
                      terapis perorangan berpengalaman dengan teknik pijat urat tradisional Bali.
                    </p>

                    <div className="flex items-start gap-3 px-4 py-3.5 rounded-xl bg-[#23402E] border border-[#F7F4EE]/12 max-w-xl">
                      <CheckCircle2
                        className="w-4 h-4 text-[#E2A972] shrink-0 mt-1"
                        strokeWidth={1.5}
                      />
                      <p className="text-sm text-[#F7F4EE]/90 leading-relaxed">
                        Melayani fisioterapi urat kejepit L4, L5, S1, terapi stroke karena
                        penyumbatan pembuluh darah, dan keluhan cidera urat.
                      </p>
                    </div>

                    {/* Tombol Aksi: 1 Primary + 1 Secondary */}
                    <div className="pt-2 flex flex-wrap items-center gap-3">
                      <button
                        onClick={() => setActivePage('katalog')}
                        className="h-12 px-6 rounded-lg bg-[#B8733B] hover:bg-[#a36330] text-white font-medium text-sm sm:text-base transition-colors duration-150 flex items-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E2A972]"
                      >
                        <span>Lihat Katalog & Harga</span>
                        <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
                      </button>

                      <button
                        onClick={() => setActivePage('kontak')}
                        className="h-12 px-6 rounded-lg bg-[#23402E] hover:bg-[#2b4d38] text-[#F7F4EE] border border-[#F7F4EE]/15 font-medium text-sm sm:text-base transition-colors duration-150 flex items-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E2A972]"
                      >
                        <MessageCircle className="w-4 h-4 text-[#E2A972]" strokeWidth={1.5} />
                        <span>Jadwalkan Panggilan</span>
                      </button>
                    </div>
                  </div>

                  {/* Kolom Kanan: Visual Moment + Circular Owner Portrait */}
                  <div className="lg:col-span-5">
                    <div className="rounded-2xl overflow-hidden border border-[#F7F4EE]/12 bg-[#23402E] p-4">
                      <div className="relative h-72 sm:h-80 rounded-xl overflow-hidden">
                        <img
                          src="https://images.unsplash.com/photo-1600334129128-685c5582fd35?auto=format&fit=crop&w=900&q=85"
                          alt="Minyak esensial dan handuk hangat Bali"
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute bottom-3 right-3 w-24 h-24 sm:w-28 sm:h-28 rounded-full overflow-hidden border-2 border-[#F7F4EE] bg-[#F7F4EE] shadow-[0_8px_24px_rgba(0,0,0,0.2)]">
                          <img
                            src="/owner.jpg"
                            alt="Foto Owner & Terapis Swastika Pijat Solo"
                            className="w-full h-full object-cover"
                          />
                        </div>
                      </div>

                      <div className="pt-4 px-1 flex items-center justify-between gap-4">
                        <div>
                          <p className="text-xs text-[#E2A972] font-medium">
                            Layanan terapis mandiri
                          </p>
                          <h2 className="font-serif-bali text-2xl font-medium text-[#FDFBF7] mt-0.5">
                            Privat, aman & higienis
                          </h2>
                          <p className="text-sm text-[#F7F4EE]/75 mt-1">
                            Fokus penuh pada kenyamanan satu pelanggan di setiap sesi kunjungan.
                          </p>
                        </div>
                        <FrangipaniMotif className="w-10 h-10 shrink-0" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* PROFIL TERAPIS & KEUNGGULAN PERSONAL */}
            <section className="py-16 md:py-24 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                {/* Foto Kolase Visual */}
                <div className="lg:col-span-5">
                  <div className="relative rounded-2xl overflow-hidden border border-[#1F1B16]/10 bg-[#FDFBF7]">
                    <img
                      src="https://images.unsplash.com/photo-1519823551278-64ac92734fb1?auto=format&fit=crop&w=900&q=85"
                      alt="Terapi pijat urat tradisional Bali"
                      className="w-full h-[400px] object-cover"
                    />
                    <div className="p-5 border-t border-[#1F1B16]/10">
                      <span className="text-xs font-medium text-[#9E5E2B]">
                        Profil usaha perorangan
                      </span>
                      <h3 className="font-serif-bali text-2xl font-medium text-[#1F1B16] mt-0.5">
                        Melayani sepenuh hati tanpa perantara
                      </h3>
                    </div>
                  </div>
                </div>

                {/* Narasi Profil Bisnis */}
                <div className="lg:col-span-7 space-y-6">
                  <div className="inline-flex items-center gap-2 text-[#9E5E2B] font-medium text-sm">
                    <Leaf className="w-4 h-4" strokeWidth={1.5} />
                    <span>Tentang layanan kami</span>
                  </div>

                  <h2 className="font-serif-bali text-3xl sm:text-4xl font-medium text-[#1F1B16] leading-tight">
                    Mengapa memilih terapis panggilan perorangan kami
                  </h2>

                  <p className="text-[#5E554A] leading-relaxed text-base">
                    Berbeda dengan tempat spa besar atau agen penyalur cabang, layanan{' '}
                    <strong className="font-semibold text-[#1F1B16]">
                      Swastika Pijat Solo
                    </strong>{' '}
                    ini dikelola secara mandiri (perorangan). Anda berkomunikasi langsung dengan
                    terapis yang akan datang ke rumah Anda, sehingga kualitas pijatan, ketepatan
                    waktu, serta kenyamanan privasi Anda tetap terjaga.
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                    {[
                      {
                        icon: Award,
                        title: 'Keahlian pijat urat khas Bali',
                        desc: 'Tekanan pijat yang pas dan terarah pada simpul otot serta urat yang tegang untuk hasil relaksasi maksimal.'
                      },
                      {
                        icon: ShieldCheck,
                        title: 'Perlengkapan bersih & berkualitas',
                        desc: 'Menggunakan minyak pijat yang nyaman di kulit serta lulur tradisional berkualitas yang aman dan lembut.'
                      },
                      {
                        icon: Heart,
                        title: 'Ramah, sopan & amanah',
                        desc: 'Mengutamakan etika pelayanan rumahan yang sopan, menjaga kebersihan, dan menghormati privasi keluarga Anda.'
                      },
                      {
                        icon: CheckCircle2,
                        title: 'Tarif transparan tanpa tambahan',
                        desc: 'Semua tarif tercantum jelas di katalog, memudahkan Anda memilih layanan sesuai kebutuhan dan anggaran.'
                      }
                    ].map((feature, idx) => {
                      const Icon = feature.icon;
                      return (
                        <div
                          key={idx}
                          className="p-5 rounded-xl bg-[#FDFBF7] border border-[#1F1B16]/10"
                        >
                          <div className="w-8 h-8 rounded-lg bg-[#EFE9DF] text-[#5E554A] flex items-center justify-center mb-3">
                            <Icon className="w-4 h-4" strokeWidth={1.5} />
                          </div>
                          <h3 className="font-medium text-[#1F1B16] text-base mb-1">
                            {feature.title}
                          </h3>
                          <p className="text-sm text-[#5E554A] leading-relaxed">{feature.desc}</p>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </section>

            {/* GALERI PENGALAMAN PERAWATAN */}
            <section className="py-16 md:py-20 bg-[#EFE9DF] border-t border-[#1F1B16]/10">
              <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="max-w-2xl mb-10">
                  <span className="text-sm font-medium text-[#9E5E2B]">
                    Suasana & perawatan
                  </span>
                  <h2 className="font-serif-bali text-3xl sm:text-4xl font-medium text-[#1F1B16] mt-1">
                    Pengalaman spa Bali di kenyamanan rumah sendiri
                  </h2>
                  <p className="text-sm sm:text-base text-[#5E554A] mt-2">
                    Dari pijat urat seluruh badan, lulur Bali tradisional, hingga perawatan khusus ibu
                    hamil dan refleksi kaki di Solo.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {[
                    {
                      title: 'Minyak aromaterapi hangat',
                      desc: 'Membantu melemaskan otot kaku sekaligus memberikan efek ketenangan pikiran.',
                      img: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=800&q=80',
                      tag: 'Relaksasi otot'
                    },
                    {
                      title: 'Lulur tradisional Bali',
                      desc: 'Perawatan scrub tubuh yang lembut untuk mengangkat sel kulit mati dan mencerahkan kulit.',
                      img: 'https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&w=800&q=80',
                      tag: 'Perawatan kulit'
                    },
                    {
                      title: 'Terapi spesifik & ibu hamil',
                      desc: 'Tersedia Pregnancy Massage, Totok Wajah, Refleksi Kaki, hingga Kerokan tradisional.',
                      img: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=800&q=80',
                      tag: 'Sesuai kebutuhan'
                    }
                  ].map((item, i) => (
                    <div
                      key={i}
                      className="rounded-2xl overflow-hidden bg-[#FDFBF7] border border-[#1F1B16]/10"
                    >
                      <div className="h-52 overflow-hidden">
                        <img
                          src={item.img}
                          alt={item.title}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="p-6">
                        <span className="text-xs font-medium text-[#9E5E2B]">{item.tag}</span>
                        <h3 className="font-serif-bali text-2xl font-medium text-[#1F1B16] mt-1 mb-2">
                          {item.title}
                        </h3>
                        <p className="text-sm text-[#5E554A] leading-relaxed">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Banner Ajakan ke Halaman Katalog */}
                <div className="mt-12 rounded-2xl bg-[#1B3324] p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
                  <div className="text-[#F7F4EE]">
                    <h3 className="font-serif-bali text-2xl sm:text-3xl font-medium">
                      Siap merasakan tubuh yang lebih segar dan ringan
                    </h3>
                    <p className="text-[#F7F4EE]/80 text-sm sm:text-base mt-1">
                      Lihat daftar lengkap 10 menu pijat dan perawatan kami dengan tarif yang jelas.
                    </p>
                  </div>
                  <button
                    onClick={() => setActivePage('katalog')}
                    className="h-11 px-6 rounded-lg bg-[#B8733B] hover:bg-[#a36330] text-white font-medium text-sm transition-colors duration-150 shrink-0 flex items-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E2A972]"
                  >
                    <span>Buka Katalog Harga</span>
                    <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
                  </button>
                </div>
              </div>
            </section>
          </div>
        )}

        {/* =================================================================
            PAGE 2: KATALOG LAYANAN & HARGA
           ================================================================= */}
        {activePage === 'katalog' && (
          <div className="animate-page-fade py-12 md:py-16 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Header Katalog */}
            <div className="max-w-2xl mb-10">
              <span className="text-sm font-medium text-[#9E5E2B]">
                Daftar menu & tarif resmi
              </span>
              <h1 className="font-serif-bali text-4xl sm:text-5xl font-medium text-[#1F1B16] mt-1">
                Katalog Layanan Swastika Pijat Solo
              </h1>
              <p className="text-[#5E554A] mt-3 text-base leading-relaxed">
                Pilih layanan pijat atau perawatan tubuh yang sesuai dengan kebutuhan Anda. Anda
                dapat memesan satuan maupun menggabungkan beberapa perawatan sekaligus.
              </p>
            </div>

            {/* Filter Kategori */}
            <div className="flex flex-wrap items-center gap-2 mb-8">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`h-9 px-4 rounded-lg text-sm font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B8733B]/50 ${
                    selectedCategory === cat
                      ? 'bg-[#1B3324] text-[#F7F4EE]'
                      : 'bg-[#FDFBF7] text-[#5E554A] border border-[#1F1B16]/12 hover:text-[#1F1B16] hover:bg-[#EFE9DF]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Grid Kartu Katalog Layanan */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredServices.map((service) => (
                <div
                  key={service.id}
                  className="bg-[#FDFBF7] rounded-2xl overflow-hidden border border-[#1F1B16]/10 flex flex-col"
                >
                  {/* Visual Gambar Layanan */}
                  <div className="h-48 overflow-hidden bg-[#EFE9DF]">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* Isi Konten Kartu */}
                  <div className="p-6 flex-grow flex flex-col justify-between space-y-5">
                    <div>
                      <div className="flex items-center justify-between gap-2 text-xs text-[#7B7266]">
                        <span className="font-medium text-[#9E5E2B]">{service.category}</span>
                        <span className="inline-flex items-center gap-1 tabular-nums">
                          <Clock className="w-3.5 h-3.5" strokeWidth={1.5} />
                          <span>{service.duration}</span>
                        </span>
                      </div>

                      <h2 className="font-serif-bali text-2xl font-medium text-[#1F1B16] mt-1.5 leading-snug">
                        {service.title}
                      </h2>
                      <p className="text-xs text-[#7B7266] mb-3">{service.subtitle}</p>

                      <div className="flex items-baseline justify-between py-2.5 px-3 rounded-lg bg-[#F7F4EE] border border-[#1F1B16]/8 mb-4">
                        <span className="text-xs text-[#5E554A]">{service.badge}</span>
                        <span className="font-serif-bali text-2xl font-semibold text-[#1F1B16] tabular-nums">
                          {service.priceFormatted}
                        </span>
                      </div>

                      <p className="text-sm text-[#5E554A] leading-relaxed">
                        {service.description}
                      </p>

                      {/* Poin Keunggulan */}
                      <div className="mt-4 pt-4 border-t border-[#1F1B16]/8 space-y-1.5">
                        {service.highlights.map((hl, idx) => (
                          <div
                            key={idx}
                            className="flex items-center gap-2 text-xs text-[#5E554A]"
                          >
                            <CheckCircle2
                              className="w-3.5 h-3.5 text-[#9E5E2B] shrink-0"
                              strokeWidth={1.5}
                            />
                            <span>{hl}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Tombol Aksi pada Kartu */}
                    <div className="pt-2 grid grid-cols-12 gap-2">
                      <button
                        onClick={() => handleDirectWhatsAppBooking(service)}
                        className="col-span-8 h-10 px-3 rounded-lg bg-[#1B3324] hover:bg-[#14271b] text-[#F7F4EE] text-xs sm:text-sm font-medium transition-colors duration-150 flex items-center justify-center gap-2"
                      >
                        <MessageCircle className="w-4 h-4" strokeWidth={1.5} />
                        <span>Booking WA</span>
                      </button>

                      <button
                        onClick={() => handleAddPackage(service)}
                        title="Tambahkan ke daftar kombinasi paket"
                        className="col-span-4 h-10 px-2 rounded-lg bg-[#F7F4EE] hover:bg-[#EFE9DF] text-[#1F1B16] border border-[#1F1B16]/12 text-xs font-medium transition-colors duration-150 flex items-center justify-center gap-1"
                      >
                        <Plus className="w-3.5 h-3.5" strokeWidth={1.5} />
                        <span>Paket</span>
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* =================================================================
            PAGE 3: ALAMAT & KONTAK
           ================================================================= */}
        {activePage === 'kontak' && (
          <div className="animate-page-fade py-12 md:py-16 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mb-10">
              <span className="text-sm font-medium text-[#9E5E2B]">
                Informasi lokasi & reservasi
              </span>
              <h1 className="font-serif-bali text-4xl sm:text-5xl font-medium text-[#1F1B16] mt-1">
                Alamat, Area Layanan & Kontak
              </h1>
              <p className="text-[#5E554A] mt-3 text-base leading-relaxed">
                Melayani panggilan langsung ke rumah, kos, apartemen, maupun hotel tempat Anda
                menginap. Silakan hubungi atau isi formulir jadwal di bawah ini.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Kolom Kiri: Kartu Alamat, Jam Operasional & Ketentuan */}
              <div className="lg:col-span-5 space-y-6">
                <div className="rounded-2xl bg-[#1B3324] text-[#F7F4EE] p-6 sm:p-8">
                  <span className="text-xs font-medium text-[#E2A972]">
                    Terapis panggilan perorangan
                  </span>
                  <h2 className="font-serif-bali text-3xl font-medium text-[#FDFBF7] mt-1 mb-6">
                    Swastika Pijat Solo
                  </h2>

                  <div className="space-y-5">
                    <div className="flex items-start gap-3">
                      <div className="w-8 h-8 rounded-lg bg-[#23402E] flex items-center justify-center shrink-0 mt-0.5">
                        <MapPin className="w-4 h-4 text-[#E2A972]" strokeWidth={1.5} />
                      </div>
                      <div>
                        <h3 className="font-medium text-[#FDFBF7] text-sm">
                          Alamat domisili / titik keberangkatan
                        </h3>
                        <p className="text-sm text-[#F7F4EE]/80 mt-1 leading-relaxed">
                          Jl. Kapten Pierre Tendean, Nusukan, Surakarta (Solo), Jawa Tengah 57137
                        </p>
                        <a
                          href="https://maps.app.goo.gl/SKoUsqjFJHV7fJiP9"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 mt-1.5 text-xs text-[#E2A972] hover:underline"
                        >
                          <span>Buka di Google Maps</span>
                          <ArrowRight className="w-3 h-3" strokeWidth={1.5} />
                        </a>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <div className="w-8 h-8 rounded-lg bg-[#23402E] flex items-center justify-center shrink-0 mt-0.5">
                        <Phone className="w-4 h-4 text-[#E2A972]" strokeWidth={1.5} />
                      </div>
                      <div>
                        <h3 className="font-medium text-[#FDFBF7] text-sm">WhatsApp & Telepon</h3>
                        <p className="text-base font-medium text-[#E2A972] mt-0.5 tabular-nums">
                          +62 895-3653-21606
                        </p>
                        <p className="text-xs text-[#F7F4EE]/70">
                          Chat WhatsApp untuk cek jadwal kosong
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <div className="w-8 h-8 rounded-lg bg-[#23402E] flex items-center justify-center shrink-0 mt-0.5">
                        <Clock className="w-4 h-4 text-[#E2A972]" strokeWidth={1.5} />
                      </div>
                      <div>
                        <h3 className="font-medium text-[#FDFBF7] text-sm">
                          Jam operasional panggilan
                        </h3>
                        <p className="text-sm text-[#F7F4EE]/85 mt-0.5 tabular-nums">
                          Setiap hari: 08.00 – 21.00 WIB
                        </p>
                        <p className="text-xs text-[#F7F4EE]/70 mt-0.5 tabular-nums">
                          Pemesanan terakhir pukul 19.30 WIB
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Area Jangkauan Layanan & Peta Interaktif */}
                  <div className="mt-6 rounded-xl border border-[#F7F4EE]/12 bg-[#23402E] p-4 space-y-3">
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-2.5">
                        <Compass className="w-4 h-4 text-[#E2A972] shrink-0" strokeWidth={1.5} />
                        <div>
                          <p className="text-xs font-medium text-[#FDFBF7]">
                            Area jangkauan panggilan
                          </p>
                          <p className="text-xs text-[#F7F4EE]/70">
                            Kota Solo (Surakarta) & sekitarnya
                          </p>
                        </div>
                      </div>
                      <span className="text-xs font-medium text-[#E2A972] tabular-nums shrink-0">
                        Radius ± 15 km
                      </span>
                    </div>

                    <ServiceAreaMap />

                    <p className="text-xs text-[#F7F4EE]/70 leading-relaxed">
                      Lingkaran oranye menandakan area jangkauan ± 15 km dari titik keberangkatan.
                      Geser atau perbesar peta untuk mengecek lokasi Anda.
                    </p>
                  </div>
                </div>

                {/* Kotak Ketentuan Pemesanan */}
                <div className="rounded-2xl bg-[#FDFBF7] border border-[#1F1B16]/10 p-6 space-y-3">
                  <div className="flex items-center gap-2 text-[#1F1B16] font-medium">
                    <Info className="w-4 h-4 text-[#9E5E2B]" strokeWidth={1.5} />
                    <h3>Informasi sebelum booking</h3>
                  </div>
                  <ul className="space-y-2.5 text-sm text-[#5E554A]">
                    <li className="flex items-start gap-2">
                      <CheckCircle2
                        className="w-4 h-4 text-[#9E5E2B] shrink-0 mt-0.5"
                        strokeWidth={1.5}
                      />
                      <span>
                        Disarankan melakukan reservasi 2–3 jam sebelumnya agar terapis dapat
                        mengatur waktu perjalanan.
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2
                        className="w-4 h-4 text-[#9E5E2B] shrink-0 mt-0.5"
                        strokeWidth={1.5}
                      />
                      <span>
                        Pembayaran dapat dilakukan secara tunai maupun transfer setelah sesi
                        selesai.
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2
                        className="w-4 h-4 text-[#9E5E2B] shrink-0 mt-0.5"
                        strokeWidth={1.5}
                      />
                      <span>
                        Mohon menyiapkan tempat yang nyaman di rumah (matras/kasur) untuk proses
                        pemijatan.
                      </span>
                    </li>
                  </ul>
                </div>
              </div>

              {/* Kolom Kanan: Formulir Reservasi WhatsApp */}
              <div className="lg:col-span-7">
                <div className="rounded-2xl bg-[#FDFBF7] border border-[#1F1B16]/10 p-6 sm:p-8">
                  <div className="mb-6">
                    <span className="text-xs font-medium text-[#9E5E2B]">
                      Formulir janji temu
                    </span>
                    <h2 className="font-serif-bali text-3xl font-medium text-[#1F1B16] mt-1">
                      Atur jadwal pijat ke rumah Anda
                    </h2>
                    <p className="text-sm text-[#5E554A] mt-1">
                      Lengkapi detail di bawah ini, lalu kirim untuk langsung terhubung ke WhatsApp
                      terapis.
                    </p>
                  </div>

                  <form onSubmit={handleFormSubmit} className="space-y-5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-medium text-[#1F1B16] mb-1.5">
                          Nama lengkap Anda *
                        </label>
                        <input
                          type="text"
                          required
                          placeholder="Contoh: Ibu Rina"
                          value={bookingForm.customerName}
                          onChange={(e) =>
                            setBookingForm({ ...bookingForm, customerName: e.target.value })
                          }
                          className="w-full h-11 px-3.5 rounded-lg bg-[#F7F4EE] border border-[#1F1B16]/15 text-[#1F1B16] text-sm focus:outline-none focus:border-[#B8733B]"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-medium text-[#1F1B16] mb-1.5">
                          Pilih layanan *
                        </label>
                        <select
                          value={bookingForm.selectedServiceId}
                          onChange={(e) =>
                            setBookingForm({ ...bookingForm, selectedServiceId: e.target.value })
                          }
                          className="w-full h-11 px-3.5 rounded-lg bg-[#F7F4EE] border border-[#1F1B16]/15 text-[#1F1B16] text-sm focus:outline-none focus:border-[#B8733B]"
                        >
                          {SERVICES_DATA.map((service) => (
                            <option key={service.id} value={service.id}>
                              {service.title} ({service.duration}) — {service.priceFormatted}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-medium text-[#1F1B16] mb-1.5">
                          Tanggal panggilan *
                        </label>
                        <input
                          type="date"
                          required
                          value={bookingForm.date}
                          onChange={(e) =>
                            setBookingForm({ ...bookingForm, date: e.target.value })
                          }
                          className="w-full h-11 px-3.5 rounded-lg bg-[#F7F4EE] border border-[#1F1B16]/15 text-[#1F1B16] text-sm focus:outline-none focus:border-[#B8733B]"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-medium text-[#1F1B16] mb-1.5">
                          Perkiraan jam *
                        </label>
                        <input
                          type="time"
                          required
                          value={bookingForm.time}
                          onChange={(e) =>
                            setBookingForm({ ...bookingForm, time: e.target.value })
                          }
                          className="w-full h-11 px-3.5 rounded-lg bg-[#F7F4EE] border border-[#1F1B16]/15 text-[#1F1B16] text-sm focus:outline-none focus:border-[#B8733B]"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-[#1F1B16] mb-1.5">
                        Alamat lengkap / patokan lokasi *
                      </label>
                      <textarea
                        rows={3}
                        required
                        placeholder="Nama jalan, nomor rumah, atau perumahan"
                        value={bookingForm.address}
                        onChange={(e) =>
                          setBookingForm({ ...bookingForm, address: e.target.value })
                        }
                        className="w-full p-3.5 rounded-lg bg-[#F7F4EE] border border-[#1F1B16]/15 text-[#1F1B16] text-sm focus:outline-none focus:border-[#B8733B]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-[#1F1B16] mb-1.5">
                        Keluhan otot / catatan khusus (opsional)
                      </label>
                      <input
                        type="text"
                        placeholder="Contoh: Pegal di punggung kanan, tekanan sedang"
                        value={bookingForm.notes}
                        onChange={(e) =>
                          setBookingForm({ ...bookingForm, notes: e.target.value })
                        }
                        className="w-full h-11 px-3.5 rounded-lg bg-[#F7F4EE] border border-[#1F1B16]/15 text-[#1F1B16] text-sm focus:outline-none focus:border-[#B8733B]"
                      />
                    </div>

                    <div className="pt-2">
                      <button
                        type="submit"
                        className="w-full h-12 px-6 rounded-lg bg-[#1B3324] hover:bg-[#14271b] text-[#F7F4EE] font-medium text-sm sm:text-base transition-colors duration-150 flex items-center justify-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B8733B]/50"
                      >
                        <MessageCircle className="w-4 h-4" strokeWidth={1.5} />
                        <span>Kirim Pesanan via WhatsApp</span>
                      </button>
                      <p className="text-center text-xs text-[#7B7266] mt-3">
                        Anda akan diarahkan ke aplikasi WhatsApp terapis.
                      </p>
                    </div>
                  </form>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* ==================== DRAWER PILIHAN KOMBINASI PAKET ==================== */}
      {drawerOpen && (
        <div className="fixed inset-0 z-50 flex justify-end bg-[#1F1B16]/40">
          <div className="w-full max-w-md bg-[#F7F4EE] h-full border-l border-[#1F1B16]/10 flex flex-col justify-between p-6 overflow-y-auto">
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-[#1F1B16]/10">
                <div>
                  <h3 className="font-serif-bali text-2xl font-medium text-[#1F1B16]">
                    Daftar Pilihan Paket
                  </h3>
                  <p className="text-xs text-[#5E554A]">
                    Gabungkan beberapa layanan dalam satu kunjungan
                  </p>
                </div>
                <button
                  onClick={() => setDrawerOpen(false)}
                  className="w-8 h-8 rounded-lg bg-[#FDFBF7] border border-[#1F1B16]/12 text-[#1F1B16] hover:bg-[#EFE9DF] transition-colors duration-150 flex items-center justify-center"
                  aria-label="Tutup panel"
                >
                  <X className="w-4 h-4" strokeWidth={1.5} />
                </button>
              </div>

              {selectedPackages.length === 0 ? (
                <div className="py-16 text-center space-y-3">
                  <FrangipaniMotif className="w-12 h-12 mx-auto opacity-70" />
                  <p className="font-medium text-[#1F1B16]">Belum ada layanan yang dipilih</p>
                  <p className="text-xs text-[#5E554A] max-w-xs mx-auto">
                    Klik tombol + Paket pada halaman katalog jika ingin menggabungkan beberapa
                    perawatan sekaligus.
                  </p>
                  <button
                    onClick={() => {
                      setDrawerOpen(false);
                      setActivePage('katalog');
                    }}
                    className="mt-2 h-9 px-4 rounded-lg bg-[#1B3324] text-[#F7F4EE] text-xs font-medium"
                  >
                    Lihat Katalog Layanan
                  </button>
                </div>
              ) : (
                <div className="mt-5 space-y-3">
                  {selectedPackages.map((item) => (
                    <div
                      key={item.id}
                      className="p-4 rounded-xl bg-[#FDFBF7] border border-[#1F1B16]/10 flex items-center justify-between gap-3"
                    >
                      <div>
                        <h4 className="font-medium text-sm text-[#1F1B16]">{item.title}</h4>
                        <span className="text-xs text-[#7B7266] tabular-nums">
                          {item.duration} · {item.priceFormatted} × {item.qty}
                        </span>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="font-medium text-sm text-[#1F1B16] tabular-nums">
                          {formatRupiah(item.price * item.qty)}
                        </span>
                        <button
                          onClick={() => handleRemovePackage(item.id)}
                          className="p-1.5 rounded-lg text-[#dc2626] hover:bg-[#EFE9DF] transition-colors duration-150"
                          aria-label="Hapus layanan"
                        >
                          <Trash2 className="w-4 h-4" strokeWidth={1.5} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {selectedPackages.length > 0 && (
              <div className="pt-5 border-t border-[#1F1B16]/10 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-[#5E554A]">Total estimasi</span>
                  <span className="font-serif-bali text-2xl font-semibold text-[#1F1B16] tabular-nums">
                    {formatRupiah(totalSelectedPrice)}
                  </span>
                </div>

                <button
                  onClick={handleCartWhatsAppBooking}
                  className="w-full h-11 px-5 rounded-lg bg-[#1B3324] hover:bg-[#14271b] text-[#F7F4EE] font-medium text-sm flex items-center justify-center gap-2 transition-colors duration-150"
                >
                  <MessageCircle className="w-4 h-4" strokeWidth={1.5} />
                  <span>Pesan Paket via WhatsApp</span>
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ==================== FLOATING WHATSAPP BUTTON ==================== */}
      <a
        href={`https://wa.me/${THERAPIST_WA_NUMBER}?text=${encodeURIComponent(
          'Halo kak, saya tertarik sama layanan Swastika Pijat Solo. Boleh info jadwal yang masih kosong?'
        )}`}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-40 h-11 flex items-center gap-2 bg-[#1B3324] hover:bg-[#14271b] text-[#F7F4EE] px-4 rounded-lg border border-[#F7F4EE]/15 shadow-[0_8px_24px_rgba(0,0,0,0.12)] transition-colors duration-150 font-medium text-sm"
      >
        <MessageCircle className="w-4 h-4 text-[#E2A972]" strokeWidth={1.5} />
        <span className="hidden sm:inline">Chat WhatsApp Terapis</span>
      </a>

      {/* ==================== FOOTER ==================== */}
      <footer className="bg-[#1B3324] text-[#F7F4EE]/80 border-t border-[#F7F4EE]/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
            <div>
              <div className="flex items-center gap-3">
                <FrangipaniMotif className="w-7 h-7" />
                <span className="font-serif-bali text-2xl font-medium text-[#FDFBF7]">
                  Swastika Pijat Solo
                </span>
              </div>
              <p className="text-xs text-[#F7F4EE]/70 mt-2 leading-relaxed max-w-sm">
                Layanan terapis pijat urat tradisional Bali khusus panggilan perorangan (bukan
                perusahaan atau cabang). Mengutamakan kenyamanan, kebersihan, dan tarif transparan.
              </p>
            </div>

            <div className="flex flex-wrap gap-2 md:justify-center">
              <button
                onClick={() => setActivePage('profil')}
                className="text-xs font-medium px-3.5 py-2 rounded-lg bg-[#23402E] hover:bg-[#2b4d38] text-[#F7F4EE] transition-colors duration-150"
              >
                Profil Bisnis
              </button>
              <button
                onClick={() => setActivePage('katalog')}
                className="text-xs font-medium px-3.5 py-2 rounded-lg bg-[#23402E] hover:bg-[#2b4d38] text-[#F7F4EE] transition-colors duration-150"
              >
                Katalog & Harga
              </button>
              <button
                onClick={() => setActivePage('kontak')}
                className="text-xs font-medium px-3.5 py-2 rounded-lg bg-[#23402E] hover:bg-[#2b4d38] text-[#F7F4EE] transition-colors duration-150"
              >
                Alamat & Kontak
              </button>
            </div>

            <div className="md:text-right">
              <p className="text-xs text-[#F7F4EE]/60">
                © {new Date().getFullYear()} Swastika Pijat Solo · Terapis Perorangan
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

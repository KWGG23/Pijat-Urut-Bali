import React, { useState, useEffect } from 'react';
import {
  Sparkles,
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
  Star,
  Droplets,
  Leaf,
  Award,
  Info,
  Compass
} from 'lucide-react';

// Data Katalog Layanan sesuai dengan gambar daftar harga yang diberikan
const SERVICES_DATA = [
  {
    id: 'full-body',
    category: 'Paket Utama',
    title: 'FULL BODY MASSAGE',
    subtitle: 'Pijat Urat Seluruh Tubuh Khas Bali',
    duration: '1 JAM',
    price: 225000,
    priceFormatted: 'Rp 225.000',
    badge: 'Paling Diminati',
    description:
      'Teknik pijat urat tradisional Bali menyeluruh dari ujung kaki hingga kepala untuk melancarkan peredaran darah, mengurai otot kaku, dan mengembalikan kebugaran tubuh.',
    image:
      'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=900&q=80',
    highlights: ['Minyak Aromaterapi Hangat', 'Fokus Titik Urat & Otot', 'Relaksasi Total']
  },
  {
    id: 'pijat-lulur',
    category: 'Paket Utama',
    title: 'PIJAT + LULUR',
    subtitle: 'Kombinasi Pijat Urat & Perawatan Kulit',
    duration: '1,5 JAM',
    price: 350000,
    priceFormatted: 'Rp 350.000',
    badge: 'Paket Lengkap 🌸',
    description:
      'Perpaduan sempurna antara pijat urat seluruh tubuh selama 1 jam dilanjutkan dengan lulur tradisional untuk mengangkat sel kulit mati dan membuat kulit terasa halus.',
    image:
      'https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&w=900&q=80',
    highlights: ['Pijat Seluruh Badan', 'Lulur Tradisional', 'Kulit Cerah & Wangi']
  },
  {
    id: 'pregnancy-massage',
    category: 'Perawatan Khusus',
    title: 'PREGNANCY MASSAGE / SCRUB',
    subtitle: 'Pijat Lembut & Scrub Khusus Ibu Hamil',
    duration: '1,5 JAM',
    price: 150000,
    priceFormatted: 'Rp 150.000',
    badge: 'Khusus Ibu Hamil 🤰',
    description:
      'Teknik pijatan lembut dengan posisi yang aman dan nyaman khusus bagi ibu hamil untuk meredakan pegal di area pinggang, punggung, serta mengurangi ketegangan.',
    image:
      'https://images.unsplash.com/photo-1519823551278-64ac92734fb1?auto=format&fit=crop&w=900&q=80',
    highlights: ['Tekanan Lembut & Aman', 'Meredakan Pegal Pinggang', 'Menenangkan Pikiran']
  },
  {
    id: 'lulur-purbasari',
    category: 'Perawatan Tubuh',
    title: 'LULUR (Merk Purbasari)',
    subtitle: 'Body Scrub Tradisional Alami',
    duration: '30 MENIT',
    price: 150000,
    priceFormatted: 'Rp 150.000',
    badge: 'Merk Purbasari',
    description:
      'Perawatan scrub seluruh tubuh menggunakan lulur berkualitas merk Purbasari untuk membersihkan kotoran, mencerahkan kulit kusam, dan memberikan aroma menenangkan.',
    image:
      'https://images.unsplash.com/photo-1600334129128-685c5582fd35?auto=format&fit=crop&w=900&q=80',
    highlights: ['Menggunakan Merk Purbasari', 'Mengangkat Sel Kulit Mati', 'Melembapkan Kulit']
  },
  {
    id: 'back-massage-1jam',
    category: 'Perawatan Spesifik',
    title: 'BACK MASSAGE (PIJAT PUNGGUNG)',
    subtitle: 'Fokus Punggung, Bahu & Leher (Durasi 1 Jam)',
    duration: '1 JAM',
    price: 175000,
    priceFormatted: 'Rp 175.000',
    badge: 'Pilihan 1 Jam',
    description:
      'Penanganan intensif selama 1 jam penuh pada area punggung, belikat, bahu, dan leher yang sering mengalami ketegangan akibat aktivitas kerja atau duduk terlalu lama.',
    image:
      'https://images.unsplash.com/photo-1519824145371-296894a0daa9?auto=format&fit=crop&w=900&q=80',
    highlights: ['Mengurai Otot Belikat', 'Meredakan Pegal Bahu', 'Durasi Lebih Puas']
  },
  {
    id: 'back-massage-30m',
    category: 'Perawatan Spesifik',
    title: 'BACK MASSAGE (PIJAT PUNGGUNG)',
    subtitle: 'Fokus Punggung, Bahu & Leher (Durasi 30 Menit)',
    duration: '30 MENIT',
    price: 150000,
    priceFormatted: 'Rp 150.000',
    badge: 'Pilihan 30 Menit',
    description:
      'Sesi singkat namun efektif untuk melemaskan urat tegang di area punggung dan bahu bagian atas saat waktu Anda terbatas.',
    image:
      'https://images.unsplash.com/photo-1519824145371-296894a0daa9?auto=format&fit=crop&w=900&q=80',
    highlights: ['Cepat & Efektif', 'Fokus Punggung & Leher', 'Praktis di Rumah']
  },
  {
    id: 'reflexi-kaki',
    category: 'Perawatan Spesifik',
    title: 'REFLEXI KAKI',
    subtitle: 'Pijat Titik Saraf Telapak & Betis',
    duration: '30 MENIT',
    price: 90000,
    priceFormatted: 'Rp 90.000',
    badge: 'Segar Kembali',
    description:
      'Penekanan titik-titik refleksi pada telapak kaki hingga betis untuk melancarkan aliran darah, menghilangkan rasa berat pada kaki, dan memulihkan energi.',
    image:
      'https://images.unsplash.com/photo-1519415510236-718bdfcd89c8?auto=format&fit=crop&w=900&q=80',
    highlights: ['Titik Akupresur Kaki', 'Mengurangi Kaki Pegal', 'Melancarkan Sirkulasi']
  },
  {
    id: 'totok-wajah',
    category: 'Perawatan Ekspres',
    title: 'TOTOK WAJAH',
    subtitle: 'Akupresur Wajah & Aura Relaksasi',
    duration: '30 MENIT',
    price: 75000,
    priceFormatted: 'Rp 75.000',
    badge: 'Wajah Segar',
    description:
      'Pijatan lembut pada titik meridian wajah untuk melancarkan peredaran darah, meredakan ketegangan otot wajah, mengurangi pusing, dan membuat wajah tampak segar.',
    image:
      'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=900&q=80',
    highlights: ['Melancarkan Sirkulasi Wajah', 'Meredakan Pusing Ringan', 'Kulit Tampak Cerah']
  },
  {
    id: 'pijat-kepala',
    category: 'Perawatan Ekspres',
    title: 'PIJAT KEPALA',
    subtitle: 'Relaksasi Kulit Kepala, Pelipis & Tengkuk',
    duration: '30 MENIT',
    price: 75000,
    priceFormatted: 'Rp 75.000',
    badge: 'Anti Stres',
    description:
      'Pijatan menenangkan di area kulit kepala, pelipis, dan tengkuk untuk membantu meredakan migrain, stres pikiran, dan meningkatkan kualitas tidur Anda.',
    image:
      'https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&w=900&q=80',
    highlights: ['Meredakan Sakit Kepala', 'Mengurangi Stres', 'Tidur Lebih Nyenyak']
  },
  {
    id: 'kerokan',
    category: 'Perawatan Ekspres',
    title: 'KEROKAN',
    subtitle: 'Terapi Tradisional Masuk Angin',
    duration: '30 MENIT',
    price: 75000,
    priceFormatted: 'Rp 75.000',
    badge: 'Tradisional',
    description:
      'Terapi kerokan tradisional menggunakan minyak hangat untuk membantu mengeluarkan angin, menghangatkan badan meriang, dan membuat tubuh terasa lega.',
    image:
      'https://images.unsplash.com/photo-1600334089648-b0d9d3028eb2?auto=format&fit=crop&w=900&q=80',
    highlights: ['Minyak Hangat Khusus', 'Mengatasi Masuk Angin', 'Badan Terasa Enteng']
  }
];

// Komponen Ornamen Bunga Kamboja (Frangipani) SVG untuk estetika Bali
const FrangipaniMotif = ({ className = 'w-12 h-12' }) => (
  <svg
    viewBox="0 0 100 100"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
  >
    <g opacity="0.9">
      <path
        d="M50 50 C42 25, 58 10, 65 25 C72 40, 58 48, 50 50 Z"
        fill="#FAF6F0"
        stroke="#C88A55"
        strokeWidth="1.5"
      />
      <path
        d="M50 50 C75 42, 90 58, 75 65 C60 72, 52 58, 50 50 Z"
        fill="#FAF6F0"
        stroke="#C88A55"
        strokeWidth="1.5"
      />
      <path
        d="M50 50 C58 75, 42 90, 35 75 C28 60, 42 52, 50 50 Z"
        fill="#FAF6F0"
        stroke="#C88A55"
        strokeWidth="1.5"
      />
      <path
        d="M50 50 C25 58, 10 42, 25 35 C40 28, 48 42, 50 50 Z"
        fill="#FAF6F0"
        stroke="#C88A55"
        strokeWidth="1.5"
      />
      <path
        d="M50 50 C30 30, 35 12, 48 20 C60 28, 54 44, 50 50 Z"
        fill="#FFF9EC"
        stroke="#C88A55"
        strokeWidth="1.5"
      />
      <circle cx="50" cy="50" r="7" fill="#E6A946" />
    </g>
  </svg>
);

export default function App() {
  const [activePage, setActivePage] = useState('profil'); // 'profil' | 'katalog' | 'kontak'
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('Semua');
  const [selectedPackages, setSelectedPackages] = useState([]);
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

  // Scroll ke atas dengan mulus saat berpindah halaman
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setMobileMenuOpen(false);
  }, [activePage]);

  // Nomor WhatsApp terapis (bisa disesuaikan)
  const THERAPIST_WA_NUMBER = '6288970771772';

  const formatRupiah = (number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0
    }).format(number);
  };

  // Tambah layanan ke daftar pilihan paket
  const handleAddPackage = (service) => {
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

  const handleRemovePackage = (id) => {
    setSelectedPackages((prev) => prev.filter((item) => item.id !== id));
  };

  const totalSelectedPrice = selectedPackages.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );

  // Booking langsung 1 layanan via WhatsApp
  const handleDirectWhatsAppBooking = (service) => {
    const message = `Halo, saya ingin memesan layanan *Pijat Urat Bali Panggilan* (Terapis Perorangan):\n\n• Layanan: *${service.title}*\n• Durasi: ${service.duration}\n• Harga Nett: ${service.priceFormatted}\n\nMohon info jadwal yang tersedia nggih. Terima kasih.`;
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

    const message = `Halo, saya ingin booking *Pijat Urat Bali Panggilan* dengan rincian berikut:\n\n${listText}\n\n*Total Harga Nett: ${formatRupiah(
      totalSelectedPrice
    )}*\n\nMohon konfirmasi ketersediaan jadwalnya nggih.`;
    const url = `https://wa.me/${THERAPIST_WA_NUMBER}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
  };

  // Submit formulir booking lengkap di halaman Alamat & Kontak
  const handleFormSubmit = (e) => {
    e.preventDefault();
    const chosenService =
      SERVICES_DATA.find((s) => s.id === bookingForm.selectedServiceId) || SERVICES_DATA[0];

    const message = `Halo, saya ingin membuat janji *Pijat Urat Bali Panggilan*:\n\n• *Nama Pemesan:* ${
      bookingForm.customerName || '-'
    }\n• *Pilihan Layanan:* ${chosenService.title} (${chosenService.duration} - ${
      chosenService.priceFormatted
    } Nett)\n• *Tanggal & Jam:* ${bookingForm.date || 'Menyesuaikan'} pukul ${
      bookingForm.time || 'Menyesuaikan'
    }\n• *Alamat Panggilan:* ${bookingForm.address || '-'}\n• *Catatan Tambahan:* ${
      bookingForm.notes || 'Tidak ada'
    }\n\nMohon konfirmasinya nggih. Terima kasih!`;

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
    <div className="min-h-screen bg-[#FAF6F0] text-[#1E3F2B] font-sans selection:bg-[#C88A55] selection:text-white flex flex-col">
      {/* Import Google Fonts untuk kesan Serif Elegan & Sans-Serif Bersih */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,600;0,700;1,600&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap');
        .font-serif-bali {
          font-family: 'Cormorant Garamond', Georgia, serif;
        }
        .font-sans-modern {
          font-family: 'Plus Jakarta Sans', sans-serif;
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-page-fade {
          animation: fadeIn 0.45s ease-out forwards;
        }
      `}</style>

      {/* ==================== NAVBAR MULTI-HALAMAN ==================== */}
      <header className="sticky top-0 z-40 bg-[#FAF6F0]/90 backdrop-blur-md border-b border-[#1E3F2B]/10 transition-all">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Brand / Logo */}
            <button
              onClick={() => setActivePage('profil')}
              className="flex items-center gap-3 text-left group focus:outline-none"
            >
              <div className="w-11 h-11 rounded-2xl bg-[#1E3F2B] flex items-center justify-center shadow-md group-hover:scale-105 transition-transform">
                <FrangipaniMotif className="w-8 h-8" />
              </div>
              <div>
                <span className="block font-serif-bali text-2xl font-bold tracking-tight text-[#1E3F2B] leading-none">
                  Pijat Urat Bali
                </span>
                <span className="text-[11px] uppercase tracking-[0.18em] text-[#C88A55] font-semibold">
                  Terapis Panggilan Perorangan
                </span>
              </div>
            </button>

            {/* Navigasi Desktop */}
            <nav className="hidden md:flex items-center gap-2 bg-[#1E3F2B]/5 p-1.5 rounded-full border border-[#1E3F2B]/10">
              {[
                { id: 'profil', label: 'Beranda / Profil Bisnis' },
                { id: 'katalog', label: 'Katalog Layanan & Harga' },
                { id: 'kontak', label: 'Alamat & Kontak' }
              ].map((tab) => {
                const isActive = activePage === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActivePage(tab.id)}
                    className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 ${
                      isActive
                        ? 'bg-[#1E3F2B] text-[#FAF6F0] shadow-md'
                        : 'text-[#1E3F2B]/80 hover:text-[#1E3F2B] hover:bg-[#1E3F2B]/5'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </nav>

            {/* Tombol Aksi Kanan (Keranjang Paket & Booking) */}
            <div className="hidden md:flex items-center gap-3">
              <button
                onClick={() => setDrawerOpen(true)}
                className="relative px-4 py-2.5 rounded-full bg-white border border-[#C88A55]/40 text-[#1E3F2B] text-sm font-semibold hover:bg-[#C88A55]/10 transition flex items-center gap-2 shadow-sm"
              >
                <Sparkles className="w-4 h-4 text-[#C88A55]" />
                <span>Pilihan Paket</span>
                {selectedPackages.length > 0 && (
                  <span className="w-5 h-5 rounded-full bg-[#C88A55] text-white text-xs flex items-center justify-center font-bold">
                    {selectedPackages.reduce((a: any, b: { qty: any; }) => a + b.qty, 0)}
                  </span>
                )}
              </button>

              <button
                onClick={() => setActivePage('kontak')}
                className="px-5 py-2.5 rounded-full bg-[#C88A55] hover:bg-[#b57844] text-white text-sm font-semibold shadow-md hover:shadow-lg transition-all flex items-center gap-2"
              >
                <Calendar className="w-4 h-4" />
                <span>Booking Jadwal</span>
              </button>
            </div>

            {/* Tombol Menu Mobile */}
            <div className="flex items-center gap-2 md:hidden">
              <button
                onClick={() => setDrawerOpen(true)}
                className="relative p-2.5 rounded-xl bg-white border border-[#1E3F2B]/15 text-[#1E3F2B]"
                aria-label="Pilihan Paket"
              >
                <Sparkles className="w-5 h-5 text-[#C88A55]" />
                {selectedPackages.length > 0 && (
                  <span className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full bg-[#C88A55] text-white text-[11px] flex items-center justify-center font-bold">
                    {selectedPackages.reduce((a, b) => a + b.qty, 0)}
                  </span>
                )}
              </button>
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2.5 rounded-xl bg-[#1E3F2B] text-[#FAF6F0]"
                aria-label="Toggle Menu"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Dropdown Menu Mobile */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-[#FAF6F0] border-b border-[#1E3F2B]/15 px-4 pt-2 pb-5 space-y-2 shadow-xl">
            {[
              { id: 'profil', label: '1. Beranda & Profil Bisnis' },
              { id: 'katalog', label: '2. Katalog Layanan & Harga' },
              { id: 'kontak', label: '3. Alamat & Kontak Booking' }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActivePage(tab.id)}
                className={`w-full text-left px-4 py-3.5 rounded-xl font-semibold text-sm transition ${
                  activePage === tab.id
                    ? 'bg-[#1E3F2B] text-[#FAF6F0]'
                    : 'bg-white text-[#1E3F2B] border border-[#1E3F2B]/10'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        )}
      </header>

      {/* ==================== KONTEN UTAMA PER HALAMAN ==================== */}
      <main className="flex-grow font-sans-modern">
        {/* =================================================================
            PAGE 1: PROFIL BISNIS (HOME & PERSONAL THERAPIST PROFILE)
           ================================================================= */}
        {activePage === 'profil' && (
          <div className="animate-page-fade">
            {/* HERO SECTION FULL-BLEED */}
            <section className="relative overflow-hidden bg-[#1E3F2B] text-[#FAF6F0]">
              {/* Background Image dengan Overlay Gradasi Mewah */}
              <div className="absolute inset-0">
                <img
                  src="https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1800&q=85"
                  alt="Suasana Relaksasi Spa Bali"
                  className="w-full h-full object-cover opacity-35 scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-[#1E3F2B] via-[#1E3F2B]/90 to-[#1E3F2B]/60" />
              </div>

              <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 lg:py-28">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                  {/* Kolom Kiri: Copywriting & CTA */}
                  <div className="lg:col-span-7 space-y-6">

                    <h1 className="font-serif-bali text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.12] text-white">
                      Sentuhan Autentik{' '}
                      <span className="text-[#E2A972] italic">Pijat Urat Bali</span>, Langsung
                      di Rumah Anda.
                    </h1>

                    <p className="text-base sm:text-lg text-[#FAF6F0]/85 max-w-2xl leading-relaxed">
                      Nikmati ketenangan dan pemulihan otot tanpa perlu keluar rumah atau terjebak
                      macet. Ditangani langsung oleh terapis berpengalaman dengan teknik pijat
                      urat tradisional Bali yang menenangkan dan menyegarkan.
                    </p>


                    {/* Tombol Aksi */}
                    <div className="pt-2 flex flex-wrap items-center gap-4">
                      <button
                        onClick={() => setActivePage('katalog')}
                        className="px-7 py-4 rounded-full bg-[#C88A55] hover:bg-[#b57844] text-white font-bold text-sm sm:text-base shadow-xl hover:shadow-2xl transition-all flex items-center gap-2.5 group"
                      >
                        <span>Lihat Katalog & Harga</span>
                        <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                      </button>

                      <button
                        onClick={() => setActivePage('kontak')}
                        className="px-7 py-4 rounded-full bg-white/10 hover:bg-white/20 text-white border border-white/25 backdrop-blur-md font-semibold text-sm sm:text-base transition-all flex items-center gap-2"
                      >
                        <MessageCircle className="w-5 h-5 text-[#E2A972]" />
                        <span>Jadwalkan Panggilan</span>
                      </button>
                    </div>
                  </div>

                  {/* Kolom Kanan: Visual Showcase Kartu Glassmorphism */}
                  <div className="lg:col-span-5">
                    <div className="relative rounded-3xl overflow-hidden border border-[#C88A55]/40 shadow-2xl bg-[#163020]/80 backdrop-blur-md p-6 sm:p-8">
                      <div className="relative h-64 sm:h-72 rounded-2xl overflow-hidden mb-6">
                        <img
                          src="https://images.unsplash.com/photo-1600334129128-685c5582fd35?auto=format&fit=crop&w=900&q=85"
                          alt="Minyak Esensial dan Handuk Hangat Bali"
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute top-3 right-3 bg-[#1E3F2B]/90 backdrop-blur-md text-[#FAF6F0] px-3.5 py-1.5 rounded-full text-xs font-semibold border border-[#C88A55]/50 flex items-center gap-1.5">
                          <Sparkles className="w-3.5 h-3.5 text-[#E2A972]" />
                          <span>Home Service Eksklusif</span>
                        </div>
                      </div>

                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <p className="text-xs uppercase tracking-widest text-[#E2A972] font-semibold mb-1">
                            Layanan Terapis Mandiri
                          </p>
                          <h3 className="font-serif-bali text-2xl font-bold text-white">
                            Privat, Aman & Higienis
                          </h3>
                          <p className="text-sm text-[#FAF6F0]/75 mt-1">
                            Fokus penuh pada kenyamanan satu pelanggan di setiap sesi kunjungan.
                          </p>
                        </div>
                        <FrangipaniMotif className="w-12 h-12 shrink-0" />
                      </div>

                      <div className="mt-6 pt-5 border-t border-white/10 grid grid-cols-3 gap-2 text-center">
                        <div>
                          <span className="block font-serif-bali text-xl font-bold text-[#E2A972]">
                            9+
                          </span>
                          <span className="text-[11px] text-[#FAF6F0]/70">Pilihan Terapi</span>
                        </div>
                        <div className="border-x border-white/10">
                          <span className="block font-serif-bali text-xl font-bold text-[#E2A972]">
                            100%
                          </span>
                          <span className="text-[11px] text-[#FAF6F0]/70">Harga Nett</span>
                        </div>
                        <div>
                          <span className="block font-serif-bali text-xl font-bold text-[#E2A972]">
                            Privat
                          </span>
                          <span className="text-[11px] text-[#FAF6F0]/70">Perorangan</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* PROFIL TERAPIS & KEUNGGULAN PERSONAL */}
            <section className="py-16 md:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                {/* Foto Kolase Visual */}
                <div className="lg:col-span-5 relative">
                  <div className="relative rounded-3xl overflow-hidden shadow-xl border-4 border-white">
                    <img
                      src="https://images.unsplash.com/photo-1519823551278-64ac92734fb1?auto=format&fit=crop&w=900&q=85"
                      alt="Terapi Pijat Urat Tradisional Bali"
                      className="w-full h-[420px] object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#1E3F2B]/85 via-transparent to-transparent" />
                    <div className="absolute bottom-6 left-6 right-6 text-white">
                      <span className="inline-block px-3 py-1 rounded-full bg-[#C88A55] text-xs font-bold uppercase tracking-wider mb-2">
                        Profil Usaha Perorangan
                      </span>
                      <h3 className="font-serif-bali text-2xl font-bold">
                        Melayani Sepenuh Hati Tanpa Perantara
                      </h3>
                    </div>
                  </div>
                </div>

                {/* Narasi Profil Bisnis */}
                <div className="lg:col-span-7 space-y-6">
                  <div className="inline-flex items-center gap-2 text-[#C88A55] font-semibold text-sm uppercase tracking-wider">
                    <Leaf className="w-4 h-4" />
                    <span>Tentang Layanan Kami</span>
                  </div>

                  <h2 className="font-serif-bali text-3xl sm:text-4xl font-bold text-[#1E3F2B] leading-tight">
                    Mengapa Memilih Terapis Panggilan Perorangan Kami?
                  </h2>

                  <p className="text-[#1E3F2B]/80 leading-relaxed text-base">
                    Berbeda dengan tempat spa besar atau agen penyalur cabang, layanan{' '}
                    <strong>Pijat Urat Bali Panggilan</strong> ini dikelola secara{' '}
                    <strong>mandiri (perorangan)</strong>. Anda berkomunikasi langsung dengan
                    terapis yang akan datang ke rumah Anda, sehingga kualitas pijatan, ketepatan
                    waktu, serta kenyamanan privasi Anda benar-benar terjaga.
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                    <div className="p-5 rounded-2xl bg-white border border-[#1E3F2B]/10 shadow-sm hover:shadow-md transition">
                      <div className="w-10 h-10 rounded-xl bg-[#1E3F2B]/10 text-[#1E3F2B] flex items-center justify-center mb-3">
                        <Award className="w-5 h-5 text-[#C88A55]" />
                      </div>
                      <h4 className="font-bold text-[#1E3F2B] mb-1">
                        Keahlian Pijat Urat Khas Bali
                      </h4>
                      <p className="text-sm text-[#1E3F2B]/70 leading-relaxed">
                        Tekanan pijat yang pas dan terarah pada simpul otot serta urat yang tegang
                        untuk hasil relaksasi maksimal.
                      </p>
                    </div>

                    <div className="p-5 rounded-2xl bg-white border border-[#1E3F2B]/10 shadow-sm hover:shadow-md transition">
                      <div className="w-10 h-10 rounded-xl bg-[#1E3F2B]/10 text-[#1E3F2B] flex items-center justify-center mb-3">
                        <ShieldCheck className="w-5 h-5 text-[#C88A55]" />
                      </div>
                      <h4 className="font-bold text-[#1E3F2B] mb-1">
                        Perlengkapan Bersih & Berkualitas
                      </h4>
                      <p className="text-sm text-[#1E3F2B]/70 leading-relaxed">
                        Menggunakan minyak pijat yang nyaman di kulit serta lulur tradisional
                        terpercaya seperti <strong>merk Purbasari</strong>.
                      </p>
                    </div>

                    <div className="p-5 rounded-2xl bg-white border border-[#1E3F2B]/10 shadow-sm hover:shadow-md transition">
                      <div className="w-10 h-10 rounded-xl bg-[#1E3F2B]/10 text-[#1E3F2B] flex items-center justify-center mb-3">
                        <Heart className="w-5 h-5 text-[#C88A55]" />
                      </div>
                      <h4 className="font-bold text-[#1E3F2B] mb-1">
                        Ramah, Sopan & Amanah
                      </h4>
                      <p className="text-sm text-[#1E3F2B]/70 leading-relaxed">
                        Mengutamakan etika pelayanan rumahan yang sopan, menjaga kebersihan, dan
                        menghormati privasi keluarga Anda.
                      </p>
                    </div>

                    <div className="p-5 rounded-2xl bg-white border border-[#1E3F2B]/10 shadow-sm hover:shadow-md transition">
                      <div className="w-10 h-10 rounded-xl bg-[#1E3F2B]/10 text-[#1E3F2B] flex items-center justify-center mb-3">
                        <CheckCircle2 className="w-5 h-5 text-[#C88A55]" />
                      </div>
                      <h4 className="font-bold text-[#1E3F2B] mb-1">
                        Harga Nett Tanpa Biaya Tambahan
                      </h4>
                      <p className="text-sm text-[#1E3F2B]/70 leading-relaxed">
                        Semua tarif tercantum secara jelas di katalog (<em>Harga Nett Semua Nggih</em>),
                        memudahkan Anda memilih sesuai anggaran.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* GALERI PENGALAMAN PERAWATAN (VISUAL HIGHLIGHTS) */}
            <section className="py-16 bg-[#1E3F2B] text-[#FAF6F0]">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center max-w-2xl mx-auto mb-12">
                  <span className="text-xs uppercase tracking-[0.2em] text-[#E2A972] font-semibold">
                    Suasana & Perawatan
                  </span>
                  <h2 className="font-serif-bali text-3xl sm:text-4xl font-bold text-white mt-2">
                    Pengalaman Spa Bali di Kenyamanan Rumah Sendiri
                  </h2>
                  <p className="text-sm sm:text-base text-[#FAF6F0]/75 mt-3">
                    Dari pijat urat seluruh badan, lulur Purbasari, hingga perawatan khusus ibu
                    hamil dan refleksi kaki.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {[
                    {
                      title: 'Minyak Aromaterapi Hangat',
                      desc: 'Membantu melemaskan otot kaku sekaligus memberikan efek ketenangan pikiran.',
                      img: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=800&q=80',
                      tag: 'Relaksasi Otot'
                    },
                    {
                      title: 'Lulur Tradisional Bali',
                      desc: 'Perawatan scrub tubuh yang lembut untuk mengangkat sel kulit mati dan mencerahkan kulit.',
                      img: 'https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&w=800&q=80',
                      tag: 'Perawatan Kulit'
                    },
                    {
                      title: 'Terapi Spesifik & Ibu Hamil',
                      desc: 'Tersedia Pregnancy Massage, Totok Wajah, Refleksi Kaki, hingga Kerokan tradisional.',
                      img: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=800&q=80',
                      tag: 'Sesuai Kebutuhan'
                    }
                  ].map((item, i) => (
                    <div
                      key={i}
                      className="group rounded-3xl overflow-hidden bg-[#163020] border border-white/10 hover:border-[#C88A55]/60 transition-all shadow-lg"
                    >
                      <div className="relative h-56 overflow-hidden">
                        <img
                          src={item.img}
                          alt={item.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-[#1E3F2B]/85 backdrop-blur-md text-[#E2A972] text-xs font-semibold border border-[#C88A55]/40">
                          {item.tag}
                        </span>
                      </div>
                      <div className="p-6">
                        <h3 className="font-serif-bali text-2xl font-bold text-white mb-2">
                          {item.title}
                        </h3>
                        <p className="text-sm text-[#FAF6F0]/75 leading-relaxed">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Banner Ajakan ke Halaman Katalog */}
                <div className="mt-12 rounded-3xl bg-gradient-to-r from-[#C88A55] to-[#b0733f] p-8 sm:p-10 flex flex-col md:flex-row items-center justify-between gap-6 shadow-2xl">
                  <div className="text-white text-center md:text-left">
                    <h3 className="font-serif-bali text-2xl sm:text-3xl font-bold">
                      Siap Merasakan Tubuh yang Lebih Segar & Ringan?
                    </h3>
                    <p className="text-white/90 text-sm sm:text-base mt-1">
                      Lihat daftar lengkap 9 menu pijat & perawatan kami —{' '}
                      <strong>Harga Nett Semua Nggih!</strong>
                    </p>
                  </div>
                  <button
                    onClick={() => setActivePage('katalog')}
                    className="px-7 py-4 rounded-full bg-[#1E3F2B] hover:bg-[#142b1d] text-[#FAF6F0] font-bold text-sm sm:text-base shadow-lg transition shrink-0 flex items-center gap-2"
                  >
                    <span>Buka Katalog Harga</span>
                    <ArrowRight className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </section>
          </div>
        )}

        {/* =================================================================
            PAGE 2: KATALOG LAYANAN & HARGA (INTERACTIVE SERVICE CATALOG)
           ================================================================= */}
        {activePage === 'katalog' && (
          <div className="animate-page-fade py-12 md:py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Header Katalog */}
            <div className="text-center max-w-3xl mx-auto mb-10">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#1E3F2B] text-[#FAF6F0] text-xs font-semibold tracking-wider uppercase mb-4 shadow-sm">
                <Sparkles className="w-3.5 h-3.5 text-[#E2A972]" />
                <span>Daftar Menu & Tarif Resmi</span>
              </div>

              <h1 className="font-serif-bali text-4xl sm:text-5xl font-bold text-[#1E3F2B]">
                Katalog Layanan Pijat Urat Bali
              </h1>

              <p className="text-[#1E3F2B]/75 mt-3 text-base">
                Pilih layanan pijat atau perawatan tubuh yang sesuai dengan kebutuhan Anda. Anda
                dapat memesan satuan maupun menggabungkan beberapa perawatan sekaligus.
              </p>

              {/* Banner Highlight Harga Nett Semua Nggih */}
              <div className="mt-6 inline-flex items-center gap-3 px-6 py-3 rounded-2xl bg-[#1E3F2B] text-[#FAF6F0] border-2 border-[#C88A55] shadow-md">
                <FrangipaniMotif className="w-7 h-7 shrink-0" />
                <span className="font-serif-bali text-xl sm:text-2xl font-bold tracking-wide text-[#E2A972]">
                  “Harga Nett Semua Nggih”
                </span>
                <span className="hidden sm:inline text-xs bg-[#C88A55]/20 px-2.5 py-1 rounded-full text-white">
                  Tanpa Biaya Tambahan
                </span>
              </div>
            </div>

            {/* Filter Kategori Interaktif */}
            <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all ${
                    selectedCategory === cat
                      ? 'bg-[#1E3F2B] text-[#FAF6F0] shadow-md'
                      : 'bg-white text-[#1E3F2B] border border-[#1E3F2B]/15 hover:border-[#C88A55]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Grid Kartu Katalog Layanan */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
              {filteredServices.map((service) => (
                <div
                  key={service.id}
                  className="group bg-white rounded-3xl overflow-hidden border border-[#1E3F2B]/10 hover:border-[#C88A55] shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col"
                >
                  {/* Visual Gambar Layanan */}
                  <div className="relative h-52 overflow-hidden bg-[#1E3F2B]">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-95"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#1E3F2B]/80 via-transparent to-black/20" />

                    {/* Badge Kiri Atas */}
                    <span className="absolute top-3.5 left-3.5 px-3 py-1 rounded-full bg-[#FAF6F0]/95 backdrop-blur-md text-[#1E3F2B] text-xs font-bold shadow-sm">
                      {service.badge}
                    </span>

                    {/* Badge Durasi Kanan Atas */}
                    <span className="absolute top-3.5 right-3.5 px-3 py-1 rounded-full bg-[#1E3F2B]/90 backdrop-blur-md text-[#E2A972] text-xs font-bold border border-[#C88A55]/40 flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" />
                      <span>{service.duration}</span>
                    </span>

                    {/* Harga Nett di Bagian Bawah Gambar */}
                    <div className="absolute bottom-3.5 left-4 right-4 flex items-end justify-between">
                      <div>
                        <span className="text-[11px] uppercase tracking-wider text-[#FAF6F0]/80 block">
                          Tarif Nett
                        </span>
                        <span className="font-serif-bali text-2xl sm:text-3xl font-bold text-white">
                          {service.priceFormatted}
                        </span>
                      </div>
                      <span className="px-2.5 py-1 rounded-lg bg-[#C88A55] text-white text-[11px] font-bold uppercase">
                        Nett
                      </span>
                    </div>
                  </div>

                  {/* Isi Konten Kartu */}
                  <div className="p-6 flex-grow flex flex-col justify-between space-y-5">
                    <div>
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[#C88A55]">
                        {service.category}
                      </span>
                      <h3 className="font-serif-bali text-2xl font-bold text-[#1E3F2B] mt-0.5 leading-snug">
                        {service.title}
                      </h3>
                      <p className="text-xs font-semibold text-[#1E3F2B]/60 mb-3">
                        {service.subtitle}
                      </p>
                      <p className="text-sm text-[#1E3F2B]/80 leading-relaxed">
                        {service.description}
                      </p>

                      {/* Poin Keunggulan */}
                      <div className="mt-4 pt-4 border-t border-[#1E3F2B]/10 space-y-1.5">
                        {service.highlights.map((hl, idx) => (
                          <div
                            key={idx}
                            className="flex items-center gap-2 text-xs text-[#1E3F2B]/80 font-medium"
                          >
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#C88A55] shrink-0" />
                            <span>{hl}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Tombol Aksi pada Kartu */}
                    <div className="pt-2 grid grid-cols-12 gap-2">
                      <button
                        onClick={() => handleDirectWhatsAppBooking(service)}
                        className="col-span-9 py-3 px-4 rounded-xl bg-[#1E3F2B] hover:bg-[#142b1d] text-[#FAF6F0] text-xs sm:text-sm font-bold transition flex items-center justify-center gap-2 shadow-sm"
                      >
                        <MessageCircle className="w-4 h-4 text-[#E2A972]" />
                        <span>Pilih & Booking WA</span>
                      </button>

                      <button
                        onClick={() => handleAddPackage(service)}
                        title="Tambahkan ke daftar kombinasi paket"
                        className="col-span-3 py-3 px-2 rounded-xl bg-[#FAF6F0] hover:bg-[#C88A55] text-[#1E3F2B] hover:text-white border border-[#C88A55]/40 text-xs font-bold transition flex items-center justify-center gap-1"
                      >
                        <Plus className="w-4 h-4" />
                        <span>Paket</span>
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Ringkasan Tabel Harga Cepat (Untuk Kemudahan Membaca Semua Menu) */}
            <div className="mt-16 rounded-3xl bg-[#1E3F2B] text-[#FAF6F0] p-6 sm:p-10 shadow-xl border border-[#C88A55]/30">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-white/15">
                <div>
                  <h3 className="font-serif-bali text-2xl sm:text-3xl font-bold text-white">
                    Ringkasan Daftar Harga Lengkap
                  </h3>
                  <p className="text-sm text-[#FAF6F0]/75">
                    Layanan Pijat Urat Bali Panggilan (Perorangan) — Harga Nett Semua Nggih
                  </p>
                </div>
                <span className="px-4 py-2 rounded-full bg-[#C88A55] text-white text-xs font-bold uppercase tracking-wider self-start sm:self-auto">
                  Harga Nett
                </span>
              </div>

              <div className="divide-y divide-white/10 mt-2">
                {SERVICES_DATA.map((item) => (
                  <div
                    key={item.id}
                    className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 hover:bg-white/5 px-3 rounded-xl transition"
                  >
                    <div>
                      <span className="font-bold text-white text-sm sm:text-base">
                        {item.title}
                      </span>
                      <span className="ml-2 text-xs px-2.5 py-0.5 rounded-full bg-white/10 text-[#E2A972] font-semibold">
                        {item.duration}
                      </span>
                    </div>
                    <div className="flex items-center justify-between sm:justify-end gap-4">
                      <span className="font-serif-bali text-xl font-bold text-[#E2A972]">
                        {item.priceFormatted}
                      </span>
                      <button
                        onClick={() => handleDirectWhatsAppBooking(item)}
                        className="text-xs font-semibold px-3 py-1.5 rounded-lg bg-white/10 hover:bg-[#C88A55] text-white transition"
                      >
                        Pesan
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* =================================================================
            PAGE 3: ALAMAT & KONTAK (LOCATION, SERVICE AREA & BOOKING FORM)
           ================================================================= */}
        {activePage === 'kontak' && (
          <div className="animate-page-fade py-12 md:py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-12">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#1E3F2B] text-[#FAF6F0] text-xs font-semibold tracking-wider uppercase mb-4">
                <MapPin className="w-3.5 h-3.5 text-[#E2A972]" />
                <span>Informasi Lokasi & Reservasi</span>
              </div>
              <h1 className="font-serif-bali text-4xl sm:text-5xl font-bold text-[#1E3F2B]">
                Alamat, Area Layanan & Kontak
              </h1>
              <p className="text-[#1E3F2B]/75 mt-3 text-base">
                Kami melayani panggilan langsung ke rumah, kos, apartemen, maupun hotel tempat
                Anda menginap. Silakan hubungi atau isi formulir jadwal di bawah ini.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Kolom Kiri: Kartu Alamat Basecamp, Jam Operasional & Ketentuan */}
              <div className="lg:col-span-5 space-y-6">
                {/* Kartu Alamat & Kontak Utama */}
                <div className="rounded-3xl bg-[#1E3F2B] text-[#FAF6F0] p-7 sm:p-8 shadow-xl relative overflow-hidden">
                  <div className="absolute -right-6 -bottom-6 opacity-15">
                    <FrangipaniMotif className="w-40 h-40" />
                  </div>

                  <span className="inline-block px-3 py-1 rounded-full bg-[#C88A55] text-white text-xs font-bold uppercase tracking-wider mb-4">
                    Terapis Panggilan Perorangan
                  </span>

                  <h2 className="font-serif-bali text-3xl font-bold text-white mb-6">
                    Pijat Urat Bali Home Service
                  </h2>

                  <div className="space-y-5 relative z-10">
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center shrink-0 mt-0.5">
                        <MapPin className="w-5 h-5 text-[#E2A972]" />
                      </div>
                      <div>
                        <h4 className="font-bold text-white text-sm">
                          Alamat Domisili / Titik Keberangkatan
                        </h4>
                        <p className="text-sm text-[#FAF6F0]/80 mt-1 leading-relaxed">
                          Jl. Raya Purwokerto – Banyumas (Area Kota Purwokerto & Sekitarnya, Jawa
                          Tengah)
                        </p>
                        <span className="inline-block mt-1.5 text-xs text-[#E2A972] font-medium">
                          *Khusus layanan panggilan ke lokasi pelanggan (tidak buka cabang)
                        </span>
                      </div>
                    </div>

                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center shrink-0 mt-0.5">
                        <Phone className="w-5 h-5 text-[#E2A972]" />
                      </div>
                      <div>
                        <h4 className="font-bold text-white text-sm">WhatsApp & Telepon</h4>
                        <p className="text-base font-bold text-[#E2A972] mt-0.5">
                          +62 889-7077-1772
                        </p>
                        <p className="text-xs text-[#FAF6F0]/75">
                          Fast response via chat WhatsApp untuk cek jadwal kosong
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center shrink-0 mt-0.5">
                        <Clock className="w-5 h-5 text-[#E2A972]" />
                      </div>
                      <div>
                        <h4 className="font-bold text-white text-sm">Jam Operasional Panggilan</h4>
                        <p className="text-sm text-[#FAF6F0]/85 mt-0.5">
                          Setiap Hari: <strong>08.00 – 21.00 WIB</strong>
                        </p>
                        <p className="text-xs text-[#FAF6F0]/70 mt-0.5">
                          (Pemesanan terakhir pukul 19.30 WIB)
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Visual Peta Jangkauan Layanan */}
                  <div className="mt-7 rounded-2xl overflow-hidden border border-white/15 bg-[#163020] p-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-bold uppercase tracking-wider text-[#E2A972] flex items-center gap-1.5">
                        <Compass className="w-4 h-4" />
                        <span>Area Jangkauan Panggilan</span>
                      </span>
                      <span className="text-[11px] text-white/70">Radius ± 15 KM</span>
                    </div>
                    <div className="relative h-36 rounded-xl overflow-hidden bg-[#234932] flex items-center justify-center">
                      {/* Ilustrasi Peta Radius Visual */}
                      <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#FAF6F0_1px,transparent_1px)] [background-size:16px_16px]" />
                      <div className="w-32 h-32 rounded-full border-2 border-dashed border-[#E2A972]/60 flex items-center justify-center animate-pulse">
                        <div className="w-16 h-16 rounded-full bg-[#C88A55]/30 flex items-center justify-center">
                          <div className="px-3 py-1 rounded-full bg-[#FAF6F0] text-[#1E3F2B] text-xs font-bold shadow-md flex items-center gap-1">
                            <MapPin className="w-3.5 h-3.5 text-[#C88A55]" />
                            <span>Area Kota</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Kotak Ketentuan Pemesanan */}
                <div className="rounded-3xl bg-white border border-[#1E3F2B]/10 p-6 shadow-sm space-y-3">
                  <div className="flex items-center gap-2 text-[#1E3F2B] font-bold">
                    <Info className="w-5 h-5 text-[#C88A55]" />
                    <h3>Informasi Penting Sebelum Booking</h3>
                  </div>
                  <ul className="space-y-2.5 text-sm text-[#1E3F2B]/80">
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#C88A55] shrink-0 mt-0.5" />
                      <span>
                        Disarankan melakukan reservasi <strong>2–3 jam sebelumnya</strong> agar
                        terapis dapat mengatur waktu perjalanan.
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#C88A55] shrink-0 mt-0.5" />
                      <span>
                        <strong>Harga Nett Semua Nggih</strong> — pembayaran dapat dilakukan secara
                        tunai maupun transfer setelah sesi selesai.
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#C88A55] shrink-0 mt-0.5" />
                      <span>
                        Mohon menyiapkan tempat yang nyaman di rumah (matras/kasur) untuk proses
                        pemijatan.
                      </span>
                    </li>
                  </ul>
                </div>
              </div>

              {/* Kolom Kanan: Formulir Reservasi WhatsApp Otomatis */}
              <div className="lg:col-span-7">
                <div className="rounded-3xl bg-white border border-[#1E3F2B]/10 p-7 sm:p-10 shadow-lg">
                  <div className="mb-6">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#C88A55]">
                      Formulir Janji Temu Cepat
                    </span>
                    <h2 className="font-serif-bali text-3xl font-bold text-[#1E3F2B] mt-1">
                      Atur Jadwal Pijat ke Rumah Anda
                    </h2>
                    <p className="text-sm text-[#1E3F2B]/70 mt-1">
                      Lengkapi detail di bawah ini, lalu klik tombol kirim untuk langsung terhubung
                      ke WhatsApp terapis dengan format pesan otomatis.
                    </p>
                  </div>

                  <form onSubmit={handleFormSubmit} className="space-y-5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-[#1E3F2B] mb-2">
                          Nama Lengkap Anda *
                        </label>
                        <input
                          type="text"
                          required
                          placeholder="Contoh: Ibu Rina / Bapak Andi"
                          value={bookingForm.customerName}
                          onChange={(e) =>
                            setBookingForm({ ...bookingForm, customerName: e.target.value })
                          }
                          className="w-full px-4 py-3.5 rounded-xl bg-[#FAF6F0] border border-[#1E3F2B]/15 text-[#1E3F2B] text-sm focus:outline-none focus:border-[#C88A55]"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-[#1E3F2B] mb-2">
                          Pilih Layanan & Tarif Nett *
                        </label>
                        <select
                          value={bookingForm.selectedServiceId}
                          onChange={(e) =>
                            setBookingForm({ ...bookingForm, selectedServiceId: e.target.value })
                          }
                          className="w-full px-4 py-3.5 rounded-xl bg-[#FAF6F0] border border-[#1E3F2B]/15 text-[#1E3F2B] text-sm font-medium focus:outline-none focus:border-[#C88A55]"
                        >
                          {SERVICES_DATA.map((service) => (
                            <option key={service.id} value={service.id}>
                              {service.title} ({service.duration}) — {service.priceFormatted}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-[#1E3F2B] mb-2">
                          Tanggal Panggilan *
                        </label>
                        <input
                          type="date"
                          required
                          value={bookingForm.date}
                          onChange={(e) =>
                            setBookingForm({ ...bookingForm, date: e.target.value })
                          }
                          className="w-full px-4 py-3.5 rounded-xl bg-[#FAF6F0] border border-[#1E3F2B]/15 text-[#1E3F2B] text-sm focus:outline-none focus:border-[#C88A55]"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-[#1E3F2B] mb-2">
                          Perkiraan Jam *
                        </label>
                        <input
                          type="time"
                          required
                          value={bookingForm.time}
                          onChange={(e) =>
                            setBookingForm({ ...bookingForm, time: e.target.value })
                          }
                          className="w-full px-4 py-3.5 rounded-xl bg-[#FAF6F0] border border-[#1E3F2B]/15 text-[#1E3F2B] text-sm focus:outline-none focus:border-[#C88A55]"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-[#1E3F2B] mb-2">
                        Alamat Lengkap / Patokan Lokasi *
                      </label>
                      <textarea
                        rows={3}
                        required
                        placeholder="Tuliskan nama jalan, nomor rumah, perumahan, atau share lokasi saat chat di WhatsApp..."
                        value={bookingForm.address}
                        onChange={(e) =>
                          setBookingForm({ ...bookingForm, address: e.target.value })
                        }
                        className="w-full px-4 py-3.5 rounded-xl bg-[#FAF6F0] border border-[#1E3F2B]/15 text-[#1E3F2B] text-sm focus:outline-none focus:border-[#C88A55]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-[#1E3F2B] mb-2">
                        Keluhan Otot / Catatan Khusus (Opsional)
                      </label>
                      <input
                        type="text"
                        placeholder="Contoh: Pegal di bagian punggung kanan, atau minta tekanan sedang..."
                        value={bookingForm.notes}
                        onChange={(e) =>
                          setBookingForm({ ...bookingForm, notes: e.target.value })
                        }
                        className="w-full px-4 py-3.5 rounded-xl bg-[#FAF6F0] border border-[#1E3F2B]/15 text-[#1E3F2B] text-sm focus:outline-none focus:border-[#C88A55]"
                      />
                    </div>

                    <div className="pt-2">
                      <button
                        type="submit"
                        className="w-full py-4 px-6 rounded-2xl bg-[#1E3F2B] hover:bg-[#142b1d] text-[#FAF6F0] font-bold text-base shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-3"
                      >
                        <MessageCircle className="w-5 h-5 text-[#25D366]" />
                        <span>Kirim Pesanan & Konfirmasi via WhatsApp</span>
                      </button>
                      <p className="text-center text-xs text-[#1E3F2B]/60 mt-3">
                        Anda akan diarahkan langsung ke aplikasi WhatsApp terapis tanpa biaya
                        tambahan.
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
        <div className="fixed inset-0 z-50 flex justify-end bg-black/50 backdrop-blur-xs">
          <div className="w-full max-w-md bg-[#FAF6F0] h-full shadow-2xl flex flex-col justify-between p-6 overflow-y-auto">
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-[#1E3F2B]/15">
                <div>
                  <h3 className="font-serif-bali text-2xl font-bold text-[#1E3F2B]">
                    Daftar Pilihan Paket Anda
                  </h3>
                  <p className="text-xs text-[#1E3F2B]/70">
                    Gabungkan beberapa layanan dalam satu kunjungan
                  </p>
                </div>
                <button
                  onClick={() => setDrawerOpen(false)}
                  className="p-2 rounded-full bg-white text-[#1E3F2B] hover:bg-[#1E3F2B] hover:text-white transition"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {selectedPackages.length === 0 ? (
                <div className="py-16 text-center space-y-3">
                  <FrangipaniMotif className="w-16 h-16 mx-auto opacity-60" />
                  <p className="font-semibold text-[#1E3F2B]">Belum ada layanan yang dipilih</p>
                  <p className="text-xs text-[#1E3F2B]/70 max-w-xs mx-auto">
                    Klik tombol <strong>"+ Paket"</strong> pada halaman katalog jika Anda ingin
                    menggabungkan beberapa perawatan sekaligus.
                  </p>
                  <button
                    onClick={() => {
                      setDrawerOpen(false);
                      setActivePage('katalog');
                    }}
                    className="mt-2 px-5 py-2.5 rounded-full bg-[#1E3F2B] text-white text-xs font-bold"
                  >
                    Lihat Katalog Layanan
                  </button>
                </div>
              ) : (
                <div className="mt-5 space-y-3">
                  {selectedPackages.map((item) => (
                    <div
                      key={item.id}
                      className="p-4 rounded-2xl bg-white border border-[#1E3F2B]/10 flex items-center justify-between gap-3 shadow-xs"
                    >
                      <div>
                        <h4 className="font-bold text-sm text-[#1E3F2B]">{item.title}</h4>
                        <span className="text-xs text-[#1E3F2B]/65">
                          {item.duration} • {item.priceFormatted} x {item.qty}
                        </span>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="font-bold text-sm text-[#C88A55]">
                          {formatRupiah(item.price * item.qty)}
                        </span>
                        <button
                          onClick={() => handleRemovePackage(item.id)}
                          className="p-1.5 rounded-lg text-red-600 hover:bg-red-50 transition"
                          aria-label="Hapus layanan"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {selectedPackages.length > 0 && (
              <div className="pt-5 border-t border-[#1E3F2B]/15 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-semibold text-[#1E3F2B]/80">
                    Total Estimasi (Harga Nett)
                  </span>
                  <span className="font-serif-bali text-2xl font-bold text-[#1E3F2B]">
                    {formatRupiah(totalSelectedPrice)}
                  </span>
                </div>

                <button
                  onClick={handleCartWhatsAppBooking}
                  className="w-full py-3.5 px-5 rounded-2xl bg-[#1E3F2B] hover:bg-[#142b1d] text-white font-bold text-sm shadow-lg flex items-center justify-center gap-2 transition"
                >
                  <MessageCircle className="w-5 h-5 text-[#25D366]" />
                  <span>Pesan Paket Ini via WhatsApp</span>
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ==================== FLOATING WHATSAPP BUTTON ==================== */}
      <a
        href={`https://wa.me/${THERAPIST_WA_NUMBER}?text=${encodeURIComponent(
          'Halo, saya tertarik dengan layanan Pijat Urat Bali Panggilan. Boleh info jadwal kosongnya nggih?'
        )}`}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-40 flex items-center gap-2.5 bg-[#25D366] hover:bg-[#1ebe5d] text-white px-5 py-3.5 rounded-full shadow-2xl hover:scale-105 transition-all font-bold text-sm"
      >
        <MessageCircle className="w-5 h-5 fill-white" />
        <span className="hidden sm:inline">Chat WhatsApp Terapis</span>
      </a>

      {/* ==================== FOOTER ELEGAN ==================== */}
      <footer className="bg-[#163020] text-[#FAF6F0]/80 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
            <div>
              <div className="flex items-center gap-3">
                <FrangipaniMotif className="w-8 h-8" />
                <span className="font-serif-bali text-2xl font-bold text-white">
                  Pijat Urat Bali Panggilan
                </span>
              </div>
              <p className="text-xs text-[#FAF6F0]/70 mt-2 leading-relaxed max-w-sm">
                Layanan terapis pijat urat tradisional Bali khusus panggilan perorangan (bukan
                perusahaan atau cabang). Mengutamakan kenyamanan, kebersihan, dan harga nett yang
                jujur.
              </p>
            </div>

            <div className="flex flex-wrap gap-3 md:justify-center">
              <button
                onClick={() => setActivePage('profil')}
                className="text-xs font-semibold px-4 py-2 rounded-full bg-white/5 hover:bg-white/10 text-white transition"
              >
                Profil Bisnis
              </button>
              <button
                onClick={() => setActivePage('katalog')}
                className="text-xs font-semibold px-4 py-2 rounded-full bg-white/5 hover:bg-white/10 text-white transition"
              >
                Katalog & Harga
              </button>
              <button
                onClick={() => setActivePage('kontak')}
                className="text-xs font-semibold px-4 py-2 rounded-full bg-white/5 hover:bg-white/10 text-white transition"
              >
                Alamat & Kontak
              </button>
            </div>

            <div className="md:text-right">
                        <p className="text-xs text-[#FAF6F0]/60 mt-2">
                © {new Date().getFullYear()} Pijat Urat Bali Panggilan • Terapis Perorangan
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
import { createFileRoute, Link } from '@tanstack/react-router'
import {
  Heart,
  Users,
  Clock,
  Award,
  Stethoscope,
  Utensils,
  Home,
  Shield,
  BookOpen,
  Smile,
  ChevronRight,
} from 'lucide-react'

export const Route = createFileRoute('/')({
  component: HomePage,
})

function HeartSVG() {
  return (
    <svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Outer decorative ring */}
      <circle cx="100" cy="100" r="95" stroke="#C8924A" strokeWidth="1.5" strokeDasharray="6 4" opacity="0.5" />
      <circle cx="100" cy="100" r="80" stroke="#C8924A" strokeWidth="0.5" opacity="0.3" />
      {/* Geometric star pattern */}
      <polygon points="100,20 118,55 158,55 127,77 140,112 100,90 60,112 73,77 42,55 82,55" fill="none" stroke="#C8924A" strokeWidth="1" opacity="0.6" />
      {/* Central heart */}
      <path d="M100 130 C100 130 55 100 55 75 C55 60 67 50 80 55 C88 58 95 65 100 72 C105 65 112 58 120 55 C133 50 145 60 145 75 C145 100 100 130 100 130Z" fill="#C8924A" opacity="0.9" />
      {/* Inner highlight */}
      <path d="M100 120 C100 120 70 100 70 82 C70 73 76 67 85 70 C91 72 96 78 100 84 C104 78 109 72 115 70 C124 67 130 73 130 82 C130 100 100 120 100 120Z" fill="#E8B574" opacity="0.6" />
      {/* Hands silhouette - simplified */}
      <ellipse cx="100" cy="155" rx="30" ry="12" fill="#2D7A5F" opacity="0.7" />
      <rect x="78" y="143" width="44" height="14" rx="7" fill="#2D7A5F" opacity="0.6" />
    </svg>
  )
}

function ElderlyCareSVG() {
  return (
    <svg viewBox="0 0 300 260" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Background circle */}
      <circle cx="150" cy="130" r="120" fill="#2D7A5F" opacity="0.15" />
      {/* Elderly person silhouette */}
      <circle cx="120" cy="70" r="25" fill="#C8924A" opacity="0.8" />
      <path d="M95 100 Q120 120 145 100 L155 170 Q120 185 85 170 Z" fill="#C8924A" opacity="0.6" />
      <line x1="100" y1="165" x2="90" y2="210" stroke="#C8924A" strokeWidth="8" strokeLinecap="round" opacity="0.7" />
      <line x1="140" y1="165" x2="150" y2="210" stroke="#C8924A" strokeWidth="8" strokeLinecap="round" opacity="0.7" />
      {/* Cane */}
      <line x1="88" y1="210" x2="80" y2="240" stroke="#7C6B5A" strokeWidth="4" strokeLinecap="round" />
      <ellipse cx="76" cy="242" rx="8" ry="4" fill="#7C6B5A" opacity="0.7" />
      {/* Caregiver hand */}
      <circle cx="195" cy="80" r="22" fill="#1B5E48" opacity="0.8" />
      <path d="M173 108 Q195 125 217 108 L225 165 Q195 178 165 165 Z" fill="#1B5E48" opacity="0.7" />
      {/* Connecting element - arms */}
      <path d="M143 130 Q165 140 173 130" stroke="#E8B574" strokeWidth="5" strokeLinecap="round" fill="none" />
      {/* Heart above */}
      <path d="M155 50 C155 50 140 38 140 30 C140 25 145 22 150 25 C153 26 155 29 155 32 C155 29 157 26 160 25 C165 22 170 25 170 30 C170 38 155 50 155 50Z" fill="#E8B574" />
      {/* Stars/sparkles */}
      <circle cx="60" cy="50" r="3" fill="#E8B574" opacity="0.7" />
      <circle cx="245" cy="55" r="2" fill="#E8B574" opacity="0.5" />
      <circle cx="55" cy="180" r="2.5" fill="#C8924A" opacity="0.6" />
      <circle cx="250" cy="175" r="3" fill="#C8924A" opacity="0.5" />
    </svg>
  )
}

const stats = [
  { value: '12+', label: 'Years of Service', icon: Clock },
  { value: '85+', label: 'Elders Cared For', icon: Users },
  { value: '4', label: 'Specialist Doctors', icon: Stethoscope },
  { value: '24/7', label: 'Care & Support', icon: Heart },
]

const services = [
  {
    icon: Home,
    title: 'Safe Accommodation',
    desc: 'Clean, comfortable private and shared rooms with 24/7 supervision and a warm, homelike environment.',
    color: '#1B5E48',
  },
  {
    icon: Stethoscope,
    title: 'Medical Care',
    desc: 'On-call specialist doctors for diabetes, heart conditions, and physiotherapy. Regular health checkups included.',
    color: '#C8924A',
  },
  {
    icon: Utensils,
    title: 'Nutritious Meals',
    desc: 'Three freshly prepared meals daily following individual dietary plans designed by our nutrition specialists.',
    color: '#2D7A5F',
  },
  {
    icon: Shield,
    title: 'Physical Therapy',
    desc: 'Daily physiotherapy sessions to improve mobility, prevent falls, and maintain strength and independence.',
    color: '#C8705A',
  },
  {
    icon: BookOpen,
    title: 'Spiritual Support',
    desc: 'Daily prayers, Quran recitation, and religious observances are facilitated with full respect and care.',
    color: '#1B5E48',
  },
  {
    icon: Smile,
    title: 'Social Activities',
    desc: 'Group gatherings, storytelling sessions, and family visits are warmly encouraged and celebrated.',
    color: '#C8924A',
  },
]

const founders = [
  {
    name: 'Sameer',
    role: 'Co-Founder & Director',
    initials: 'S',
    bio: 'Driven by a deep love for elders and a vision to create dignified care in Pakistan, Sameer established Sukoon Ghar as a place where every grandfather and grandmother is truly cherished.',
    color: '#1B5E48',
  },
  {
    name: 'Bilawal',
    role: 'Co-Founder & Operations Head',
    initials: 'B',
    bio: 'With a background in community welfare and healthcare management, Bilawal ensures that every resident of Sukoon Ghar receives consistent, high-quality care every single day.',
    color: '#C8924A',
  },
]

const partners = [
  { name: 'Dr. Hassan Mehmood', role: 'Medical Partner & Advisor', initials: 'HM', color: '#2D7A5F' },
  { name: 'Zara Malik', role: 'Welfare & Community Partner', initials: 'ZM', color: '#C8705A' },
  { name: 'Ahmed Farouk', role: 'Operations & Finance Partner', initials: 'AF', color: '#7C6B5A' },
]

function HomePage() {
  return (
    <main>
      {/* ─── HERO ─── */}
      <section
        className="relative min-h-screen flex items-center overflow-hidden hero-pattern"
        style={{ backgroundColor: '#1B5E48' }}
      >
        {/* Gradient overlay */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(135deg, #1B5E48 0%, #2D7A5F 50%, #1B5E48 100%)',
          }}
        />

        {/* Diagonal decorative shape */}
        <div
          className="absolute right-0 top-0 bottom-0 w-2/5 hidden lg:block"
          style={{
            background: 'linear-gradient(160deg, #2D7A5F 0%, #1a5240 100%)',
            clipPath: 'polygon(15% 0, 100% 0, 100% 100%, 0% 100%)',
          }}
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left: Text */}
            <div>
              <div
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold tracking-widest uppercase mb-6 animate-fade-up"
                style={{
                  backgroundColor: 'rgba(200,146,74,0.2)',
                  color: '#E8B574',
                  border: '1px solid rgba(200,146,74,0.3)',
                }}
              >
                <Heart size={12} fill="currentColor" />
                Sukoon Ghar • سکون گھر • Karachi, Pakistan
              </div>

              <h1
                className="text-5xl lg:text-6xl xl:text-7xl font-bold text-white leading-none mb-6 animate-fade-up-delay-1"
                style={{ fontFamily: 'Playfair Display, serif' }}
              >
                Every Elder
                <br />
                <span style={{ color: '#C8924A' }}>Deserves</span>
                <br />
                Dignity & Love
              </h1>

              <p className="text-white/70 text-lg leading-relaxed max-w-lg mb-10 animate-fade-up-delay-2">
                A compassionate sanctuary in the heart of Karachi where our
                beloved elders receive professional medical care, warm
                companionship, and the dignity they have always deserved.
              </p>

              <div className="flex flex-wrap gap-4 animate-fade-up-delay-3">
                <Link to="/donate" className="btn-gold">
                  Donate Now
                </Link>
                <Link to="/contact" className="btn-outline">
                  Visit Us Today
                </Link>
              </div>

              <div className="mt-10 pt-10 border-t border-white/10 grid grid-cols-2 gap-6 animate-fade-up-delay-4">
                <div>
                  <div className="text-3xl font-bold text-white" style={{ fontFamily: 'Playfair Display, serif' }}>
                    85+
                  </div>
                  <div className="text-white/60 text-sm mt-1">Elders Cared For</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-white" style={{ fontFamily: 'Playfair Display, serif' }}>
                    12+
                  </div>
                  <div className="text-white/60 text-sm mt-1">Years of Service</div>
                </div>
              </div>
            </div>

            {/* Right: Illustration */}
            <div className="hidden lg:flex items-center justify-center">
              <div className="relative">
                <div
                  className="w-80 h-80 rounded-full flex items-center justify-center"
                  style={{ backgroundColor: 'rgba(255,255,255,0.06)' }}
                >
                  <div
                    className="w-64 h-64 rounded-full flex items-center justify-center gold-pulse"
                    style={{ backgroundColor: 'rgba(200,146,74,0.1)' }}
                  >
                    <div className="w-52 h-52">
                      <HeartSVG />
                    </div>
                  </div>
                </div>
                {/* Floating cards */}
                <div
                  className="absolute -bottom-4 -left-8 rounded-2xl px-5 py-3 shadow-2xl text-sm font-semibold"
                  style={{ backgroundColor: '#C8924A', color: 'white' }}
                >
                  <div className="text-xl font-bold" style={{ fontFamily: 'Playfair Display, serif' }}>24/7</div>
                  <div className="text-xs opacity-80">Care & Support</div>
                </div>
                <div
                  className="absolute -top-4 -right-8 rounded-2xl px-5 py-3 shadow-2xl text-sm font-semibold"
                  style={{ backgroundColor: 'white', color: '#1B5E48' }}
                >
                  <div className="text-xl font-bold" style={{ fontFamily: 'Playfair Display, serif' }}>4</div>
                  <div className="text-xs opacity-70">Specialist Doctors</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/40">
          <div className="text-xs tracking-widest uppercase">Scroll</div>
          <div className="w-px h-12 bg-white/20 relative overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-1/2 bg-white/60 animate-bounce" />
          </div>
        </div>
      </section>

      {/* ─── STATS BAR ─── */}
      <section style={{ backgroundColor: '#FDF8F0' }} className="py-14 section-pattern">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat) => {
              const Icon = stat.icon
              return (
                <div key={stat.label} className="text-center group">
                  <div
                    className="w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-4 transition-transform group-hover:scale-110"
                    style={{ backgroundColor: '#1B5E48' }}
                  >
                    <Icon size={24} color="white" />
                  </div>
                  <div
                    className="text-4xl font-bold mb-1"
                    style={{ color: '#1B5E48', fontFamily: 'Playfair Display, serif' }}
                  >
                    {stat.value}
                  </div>
                  <div className="text-sm font-medium" style={{ color: '#7C6B5A' }}>
                    {stat.label}
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* ─── ABOUT / MISSION ─── */}
      <section className="py-24" style={{ backgroundColor: '#F0E6D3' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="w-72 h-72 mx-auto lg:mx-0">
                <ElderlyCareSVG />
              </div>
            </div>
            <div>
              <div
                className="text-xs font-bold tracking-widest uppercase mb-4"
                style={{ color: '#C8924A' }}
              >
                Our Mission
              </div>
              <h2
                className="text-4xl lg:text-5xl font-bold mb-6"
                style={{ color: '#1C1007', fontFamily: 'Playfair Display, serif' }}
              >
                A Home Built on
                <em className="not-italic" style={{ color: '#1B5E48' }}> Respect</em> &
                <em className="not-italic" style={{ color: '#C8924A' }}> Compassion</em>
              </h2>
              <p className="text-lg leading-relaxed mb-6" style={{ color: '#4A3728' }}>
                At Sukoon Ghar, we believe that growing old should be a time of peace,
                not loneliness. Our home was founded on the Islamic principle that
                serving our elders is among the most noble of deeds.
              </p>
              <p className="leading-relaxed mb-8" style={{ color: '#7C6B5A' }}>
                We provide professional medical care, nutritious halal meals,
                physiotherapy, and — most importantly — a loving community where
                every resident is known by name, heard with patience, and cared for
                with genuine warmth.
              </p>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 font-bold transition-colors hover:gap-3"
                style={{ color: '#1B5E48' }}
              >
                Schedule a Visit <ChevronRight size={18} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ─── SERVICES ─── */}
      <section className="py-24" style={{ backgroundColor: '#FDF8F0' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div
              className="text-xs font-bold tracking-widest uppercase mb-4"
              style={{ color: '#C8924A' }}
            >
              What We Offer
            </div>
            <h2
              className="text-4xl lg:text-5xl font-bold"
              style={{ color: '#1C1007', fontFamily: 'Playfair Display, serif' }}
            >
              Complete Care for Every Need
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, i) => {
              const Icon = service.icon
              return (
                <div
                  key={service.title}
                  className="rounded-3xl p-8 card-hover"
                  style={{
                    backgroundColor: i % 3 === 1 ? '#1B5E48' : 'white',
                    color: i % 3 === 1 ? 'white' : '#1C1007',
                    boxShadow: '0 4px 24px rgba(0,0,0,0.06)',
                  }}
                >
                  <div
                    className="w-14 h-14 rounded-2xl flex items-center justify-center mb-5"
                    style={{ backgroundColor: i % 3 === 1 ? 'rgba(255,255,255,0.15)' : '#F0E6D3' }}
                  >
                    <Icon size={26} color={i % 3 === 1 ? 'white' : service.color} />
                  </div>
                  <h3
                    className="text-xl font-bold mb-3"
                    style={{ fontFamily: 'Playfair Display, serif' }}
                  >
                    {service.title}
                  </h3>
                  <p
                    className="text-sm leading-relaxed"
                    style={{ opacity: i % 3 === 1 ? 0.8 : undefined, color: i % 3 === 1 ? undefined : '#7C6B5A' }}
                  >
                    {service.desc}
                  </p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* ─── FOUNDERS ─── */}
      <section className="py-24" style={{ backgroundColor: '#1B5E48' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div
              className="text-xs font-bold tracking-widest uppercase mb-4"
              style={{ color: '#E8B574' }}
            >
              The People Behind Sukoon Ghar
            </div>
            <h2
              className="text-4xl lg:text-5xl font-bold text-white"
              style={{ fontFamily: 'Playfair Display, serif' }}
            >
              Our Founders & Partners
            </h2>
          </div>

          {/* Founders */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            {founders.map((founder) => (
              <div
                key={founder.name}
                className="rounded-3xl p-8 flex gap-6 items-start"
                style={{ backgroundColor: 'rgba(255,255,255,0.08)' }}
              >
                <div
                  className="w-20 h-20 rounded-2xl flex items-center justify-center text-white text-2xl font-bold flex-shrink-0"
                  style={{ backgroundColor: founder.color, fontFamily: 'Playfair Display, serif' }}
                >
                  {founder.initials}
                </div>
                <div>
                  <div
                    className="text-xl font-bold text-white mb-1"
                    style={{ fontFamily: 'Playfair Display, serif' }}
                  >
                    {founder.name}
                  </div>
                  <div className="text-sm mb-4" style={{ color: '#E8B574' }}>
                    {founder.role}
                  </div>
                  <p className="text-sm leading-relaxed text-white/70">{founder.bio}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Partners */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {partners.map((partner) => (
              <div
                key={partner.name}
                className="rounded-2xl p-6 text-center"
                style={{ backgroundColor: 'rgba(255,255,255,0.05)' }}
              >
                <div
                  className="w-16 h-16 rounded-full flex items-center justify-center text-white font-bold text-lg mx-auto mb-4"
                  style={{ backgroundColor: partner.color }}
                >
                  {partner.initials}
                </div>
                <div className="text-white font-bold mb-1">{partner.name}</div>
                <div className="text-xs" style={{ color: '#E8B574' }}>{partner.role}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── DOCTORS PREVIEW ─── */}
      <section className="py-24" style={{ backgroundColor: '#F0E6D3' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div
            className="text-xs font-bold tracking-widest uppercase mb-4"
            style={{ color: '#C8924A' }}
          >
            Professional Medical Team
          </div>
          <h2
            className="text-4xl lg:text-5xl font-bold mb-6"
            style={{ color: '#1C1007', fontFamily: 'Playfair Display, serif' }}
          >
            Expert Doctors, Dedicated to Your Health
          </h2>
          <p className="text-lg max-w-2xl mx-auto mb-10" style={{ color: '#7C6B5A' }}>
            Our team of qualified Muslim doctors specializes in diabetes,
            cardiology, physiotherapy, and general medicine — providing regular
            checkups and personalized care plans for every resident.
          </p>
          <Link
            to="/doctors"
            className="btn-gold inline-flex items-center gap-2"
          >
            Meet Our Doctors <ChevronRight size={18} />
          </Link>
        </div>
      </section>

      {/* ─── DONATION CTA ─── */}
      <section
        className="py-24 relative overflow-hidden hero-pattern"
        style={{ backgroundColor: '#120A04' }}
      >
        <div className="absolute inset-0 opacity-30" style={{ background: 'radial-gradient(circle at 30% 50%, #C8924A 0%, transparent 60%)' }} />
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Heart size={48} color="#C8924A" fill="#C8924A" className="mx-auto mb-6" />
          <h2
            className="text-4xl lg:text-5xl font-bold text-white mb-6"
            style={{ fontFamily: 'Playfair Display, serif' }}
          >
            Your Donation Changes Lives
          </h2>
          <p className="text-xl text-white/70 mb-4 leading-relaxed">
            A small act of kindness today brings immeasurable comfort to an elder
            who needs it most. Every rupee donated goes directly toward care,
            medicine, and meals.
          </p>
          <p className="text-white/50 mb-10 italic" style={{ fontFamily: 'Playfair Display, serif' }}>
            "The best of people are those who are most beneficial to others." — Prophet Muhammad ﷺ
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/donate" className="btn-gold text-lg" style={{ padding: '1rem 2.5rem' }}>
              Donate in PKR
            </Link>
            <Link to="/contact" className="btn-outline text-lg" style={{ padding: '1rem 2.5rem' }}>
              Get in Touch
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}

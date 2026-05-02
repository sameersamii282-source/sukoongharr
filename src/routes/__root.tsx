import { useState } from 'react'
import { HeadContent, Scripts, createRootRoute, Outlet } from '@tanstack/react-router'
import { Link } from '@tanstack/react-router'
import { Menu, X, Heart, Phone, MapPin } from 'lucide-react'
import '../styles.css'

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      { title: 'Sukoon Ghar – Old Age Home | Karachi, Pakistan' },
      {
        name: 'description',
        content:
          'Sukoon Ghar is a compassionate old age home in Karachi providing dignified care, medical support, and a loving home for our elders.',
      },
    ],
    links: [
      { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
      {
        rel: 'preconnect',
        href: 'https://fonts.gstatic.com',
        crossOrigin: 'anonymous',
      },
      {
        rel: 'stylesheet',
        href: 'https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400&family=Nunito:wght@300;400;500;600;700&display=swap',
      },
    ],
  }),
  shellComponent: RootDocument,
  component: RootLayout,
})

const navLinks = [
  { to: '/' as const, label: 'Home', exact: true },
  { to: '/doctors' as const, label: 'Our Doctors' },
  { to: '/diet' as const, label: 'Diet & Nutrition' },
  { to: '/donate' as const, label: 'Donate' },
  { to: '/contact' as const, label: 'Contact Us' },
]

function Nav() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav
      className="sticky top-0 z-50 shadow-lg"
      style={{ backgroundColor: '#1B5E48' }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <div
              className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 transition-transform group-hover:scale-105"
              style={{ backgroundColor: '#C8924A' }}
            >
              <Heart size={18} color="white" fill="white" />
            </div>
            <div>
              <div
                className="text-white font-bold text-lg leading-tight"
                style={{ fontFamily: 'Playfair Display, serif' }}
              >
                Sukoon Ghar
              </div>
              <div className="text-xs leading-tight" style={{ color: '#E8B574' }}>
                سکون گھر
              </div>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className="text-sm font-semibold text-white/75 hover:text-white transition-colors relative py-1"
                activeProps={{
                  className:
                    'text-sm font-semibold text-white transition-colors relative py-1 border-b-2',
                  style: { borderColor: '#C8924A' },
                }}
                activeOptions={link.exact ? { exact: true } : undefined}
              >
                {link.label}
              </Link>
            ))}
            <Link
              to="/donate"
              className="btn-gold text-sm ml-2"
              style={{ padding: '0.5rem 1.4rem' }}
            >
              Donate Now
            </Link>
          </div>

          {/* Mobile hamburger */}
          <button
            className="md:hidden text-white p-2 rounded-lg hover:bg-white/10 transition-colors"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle navigation menu"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div
            className="md:hidden pb-5 pt-3 border-t"
            style={{ borderColor: 'rgba(255,255,255,0.15)' }}
          >
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className="block py-3 px-4 text-white/80 hover:text-white hover:bg-white/10 rounded-lg font-medium transition-colors"
                onClick={() => setIsOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <div className="mt-3 px-4">
              <Link
                to="/donate"
                className="btn-gold block text-center"
                onClick={() => setIsOpen(false)}
              >
                Donate Now
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}

function Footer() {
  return (
    <footer style={{ backgroundColor: '#120A04', color: '#E8D5C0' }}>
      {/* Top bar */}
      <div style={{ backgroundColor: '#1B5E48' }} className="py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row justify-between items-center gap-3 text-sm text-white/80">
          <div className="flex items-center gap-2">
            <Phone size={14} />
            <span>+92 302 3414984</span>
            <span className="opacity-40 mx-1">|</span>
            <span>0315 1141174</span>
          </div>
          <div className="flex items-center gap-2">
            <MapPin size={14} />
            <span>Perfume Chowk, Gulistan-e-Johar Block 18, Karachi</span>
          </div>
        </div>
      </div>

      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* About */}
          <div>
            <div className="flex items-center gap-3 mb-5">
              <div
                className="w-11 h-11 rounded-full flex items-center justify-center flex-shrink-0"
                style={{ backgroundColor: '#C8924A' }}
              >
                <Heart size={18} color="white" fill="white" />
              </div>
              <div>
                <div
                  className="text-white font-bold text-xl"
                  style={{ fontFamily: 'Playfair Display, serif' }}
                >
                  Sukoon Ghar
                </div>
                <div className="text-xs" style={{ color: '#C8924A' }}>
                  سکون گھر
                </div>
              </div>
            </div>
            <p className="text-sm leading-relaxed opacity-70">
              A compassionate sanctuary in Karachi where every elder is treated
              with dignity, professional care, and unconditional love. Founded on
              the belief that our elders deserve the very best.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3
              className="text-white font-bold text-lg mb-5"
              style={{ fontFamily: 'Playfair Display, serif' }}
            >
              Quick Links
            </h3>
            <ul className="space-y-3 text-sm">
              {navLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="opacity-70 hover:opacity-100 transition-opacity hover:text-amber-400"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3
              className="text-white font-bold text-lg mb-5"
              style={{ fontFamily: 'Playfair Display, serif' }}
            >
              Contact Information
            </h3>
            <div className="space-y-4 text-sm opacity-70">
              <div className="flex items-start gap-3">
                <MapPin size={16} className="mt-0.5 flex-shrink-0" style={{ color: '#C8924A' }} />
                <span>
                  Perfume Chowk, Gulistan-e-Johar,
                  <br />
                  Block 18, Karachi, Pakistan
                </span>
              </div>
              <div className="flex items-center gap-3">
                <Phone size={16} className="flex-shrink-0" style={{ color: '#C8924A' }} />
                <div>
                  <div>+92 302 3414984</div>
                  <div>0315 1141174</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div
          className="border-t mt-12 pt-8 text-center text-sm opacity-40"
          style={{ borderColor: 'rgba(255,255,255,0.08)' }}
        >
          <p>
            Founded with love by{' '}
            <strong style={{ color: '#C8924A' }}>Sameer</strong> &{' '}
            <strong style={{ color: '#C8924A' }}>Bilawal</strong> — Partners in
            care and compassion.
          </p>
          <p className="mt-1">
            © 2024 Sukoon Ghar Old Age Home. All rights reserved. Karachi,
            Pakistan.
          </p>
        </div>
      </div>
    </footer>
  )
}

function RootLayout() {
  return (
    <>
      <Nav />
      <Outlet />
      <Footer />
    </>
  )
}

function RootDocument({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  )
}

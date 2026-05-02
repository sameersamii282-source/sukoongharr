import { useState } from 'react'
import { createFileRoute } from '@tanstack/react-router'
import { Phone, MapPin, Clock, Mail, CheckCircle, MessageSquare } from 'lucide-react'

export const Route = createFileRoute('/contact')({
  component: ContactPage,
  head: () => ({
    meta: [{ title: 'Contact Us – Sukoon Ghar Old Age Home Karachi' }],
  }),
})

function encode(data: Record<string, string>) {
  return Object.entries(data)
    .map(([key, val]) => `${encodeURIComponent(key)}=${encodeURIComponent(val)}`)
    .join('&')
}

const contactInfo = [
  {
    icon: Phone,
    title: 'Phone Numbers',
    lines: ['+92 302 3414984', '0315 1141174'],
    color: '#1B5E48',
    action: 'tel:+923023414984',
    actionLabel: 'Call Now',
  },
  {
    icon: MapPin,
    title: 'Our Address',
    lines: ['Perfume Chowk, Gulistan-e-Johar,', 'Block 18, Karachi, Pakistan'],
    color: '#C8924A',
    action: 'https://maps.google.com/?q=Gulistan+e+Johar+Block+18+Karachi',
    actionLabel: 'View on Map',
  },
  {
    icon: Clock,
    title: 'Visiting Hours',
    lines: ['Family Visits: 4 PM – 7 PM daily', 'Office: 9 AM – 5 PM Mon–Sat'],
    color: '#2D7A5F',
    action: null,
    actionLabel: null,
  },
  {
    icon: MessageSquare,
    title: 'WhatsApp',
    lines: ['Quick queries & donation confirmations', '+92 302 3414984'],
    color: '#C8705A',
    action: 'https://wa.me/923023414984',
    actionLabel: 'WhatsApp Us',
  },
]

function ContactPage() {
  const [fields, setFields] = useState({ name: '', phone: '', email: '', subject: '', message: '' })
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setFields({ ...fields, [e.target.name]: e.target.value })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    try {
      await fetch('/contact-form.html', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: encode({ 'form-name': 'contact', ...fields }),
      })
    } catch (_) {
      // Netlify processes even on error
    }
    setLoading(false)
    setSubmitted(true)
  }

  return (
    <main>
      {/* Hero */}
      <section
        className="py-24 hero-pattern"
        style={{ backgroundColor: '#1B5E48' }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div
            className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6"
            style={{ backgroundColor: 'rgba(200,146,74,0.2)' }}
          >
            <Mail size={32} color="#E8B574" />
          </div>
          <div
            className="text-xs font-bold tracking-widest uppercase mb-4"
            style={{ color: '#E8B574' }}
          >
            We're Here for You
          </div>
          <h1
            className="text-5xl lg:text-6xl font-bold text-white mb-6"
            style={{ fontFamily: 'Playfair Display, serif' }}
          >
            Contact
            <br />
            <span style={{ color: '#C8924A' }}>Sukoon Ghar</span>
          </h1>
          <p className="text-xl text-white/70 max-w-2xl mx-auto">
            Whether you want to visit, admit a loved one, volunteer, or donate —
            we're always happy to hear from you. Reach out in any way that's
            easiest for you.
          </p>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="py-16" style={{ backgroundColor: '#F0E6D3' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {contactInfo.map((info) => {
              const Icon = info.icon
              return (
                <div
                  key={info.title}
                  className="rounded-3xl p-6 card-hover"
                  style={{ backgroundColor: 'white' }}
                >
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center mb-4"
                    style={{ backgroundColor: info.color + '15' }}
                  >
                    <Icon size={22} style={{ color: info.color }} />
                  </div>
                  <h3 className="font-bold mb-3" style={{ color: '#1C1007' }}>{info.title}</h3>
                  {info.lines.map((line) => (
                    <p key={line} className="text-sm mb-1" style={{ color: '#7C6B5A' }}>{line}</p>
                  ))}
                  {info.action && (
                    <a
                      href={info.action}
                      target={info.action.startsWith('http') ? '_blank' : undefined}
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-bold mt-3 transition-colors"
                      style={{ color: info.color }}
                    >
                      {info.actionLabel}
                    </a>
                  )}
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Map + Form */}
      <section className="py-16" style={{ backgroundColor: '#FDF8F0' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">

            {/* Map placeholder + address detail */}
            <div>
              <h2
                className="text-3xl font-bold mb-6"
                style={{ color: '#1C1007', fontFamily: 'Playfair Display, serif' }}
              >
                Find Us in Karachi
              </h2>

              {/* Map graphic */}
              <div
                className="rounded-3xl overflow-hidden mb-6 relative"
                style={{ height: '300px', backgroundColor: '#2D7A5F' }}
              >
                {/* Decorative map-like visual */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <svg viewBox="0 0 400 300" className="w-full h-full opacity-20">
                    <rect x="0" y="0" width="400" height="300" fill="#1B5E48" />
                    {/* Streets */}
                    <line x1="0" y1="100" x2="400" y2="100" stroke="white" strokeWidth="3" />
                    <line x1="0" y1="200" x2="400" y2="200" stroke="white" strokeWidth="2" />
                    <line x1="100" y1="0" x2="100" y2="300" stroke="white" strokeWidth="2" />
                    <line x1="200" y1="0" x2="200" y2="300" stroke="white" strokeWidth="3" />
                    <line x1="300" y1="0" x2="300" y2="300" stroke="white" strokeWidth="2" />
                    {/* Blocks */}
                    <rect x="110" y="110" width="80" height="80" fill="white" opacity="0.15" rx="4" />
                    <rect x="210" y="110" width="80" height="80" fill="white" opacity="0.15" rx="4" />
                    <rect x="110" y="20" width="80" height="70" fill="white" opacity="0.1" rx="4" />
                    <rect x="210" y="210" width="80" height="70" fill="white" opacity="0.1" rx="4" />
                  </svg>
                </div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div
                    className="rounded-2xl px-6 py-4 text-center shadow-2xl"
                    style={{ backgroundColor: '#C8924A' }}
                  >
                    <MapPin size={28} color="white" className="mx-auto mb-2" />
                    <div className="text-white font-bold text-sm">Sukoon Ghar</div>
                    <div className="text-white/80 text-xs">Gulistan-e-Johar, Block 18</div>
                  </div>
                </div>
                <div className="absolute bottom-4 right-4">
                  <a
                    href="https://maps.google.com/?q=Gulistan+e+Johar+Block+18+Karachi+Pakistan"
                    target="_blank"
                    rel="noreferrer"
                    className="btn-gold text-xs"
                    style={{ padding: '0.5rem 1rem' }}
                  >
                    Open in Google Maps
                  </a>
                </div>
              </div>

              {/* Address details */}
              <div
                className="rounded-2xl p-6"
                style={{ backgroundColor: '#1B5E48' }}
              >
                <h3
                  className="text-white font-bold text-lg mb-4"
                  style={{ fontFamily: 'Playfair Display, serif' }}
                >
                  Detailed Address
                </h3>
                <div className="space-y-3 text-sm text-white/80">
                  <div className="flex items-start gap-3">
                    <MapPin size={16} className="mt-0.5 flex-shrink-0" style={{ color: '#E8B574' }} />
                    <div>
                      <div className="font-semibold text-white">Sukoon Ghar Old Age Home</div>
                      <div>Perfume Chowk</div>
                      <div>Gulistan-e-Johar, Block 18</div>
                      <div>Karachi, Sindh, Pakistan</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Phone size={16} className="flex-shrink-0" style={{ color: '#E8B574' }} />
                    <div>
                      <a href="tel:+923023414984" className="block hover:text-white transition-colors">+92 302 3414984</a>
                      <a href="tel:03151141174" className="block hover:text-white transition-colors">0315 1141174</a>
                    </div>
                  </div>
                  <div className="pt-2 border-t border-white/20">
                    <div className="font-semibold text-white mb-1">Getting Here</div>
                    <div className="text-white/60 text-xs">Easily accessible from main Karachi roads. Gulistan-e-Johar is well connected to all major areas of the city.</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div>
              <h2
                className="text-3xl font-bold mb-6"
                style={{ color: '#1C1007', fontFamily: 'Playfair Display, serif' }}
              >
                Send Us a Message
              </h2>

              {submitted ? (
                <div
                  className="rounded-3xl p-10 text-center"
                  style={{ backgroundColor: '#1B5E48' }}
                >
                  <CheckCircle size={48} color="#E8B574" className="mx-auto mb-4" />
                  <h3
                    className="text-2xl font-bold text-white mb-3"
                    style={{ fontFamily: 'Playfair Display, serif' }}
                  >
                    Message Received!
                  </h3>
                  <p className="text-white/80">
                    JazakAllah Khair for reaching out. Our team will get back to you
                    within 24 hours. For urgent matters, please call us directly.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <input type="hidden" name="form-name" value="contact" />
                  {/* Honeypot */}
                  <div style={{ display: 'none' }}>
                    <input name="bot-field" />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-bold mb-2" style={{ color: '#1C1007' }}>
                        Full Name <span style={{ color: '#C8705A' }}>*</span>
                      </label>
                      <input
                        type="text"
                        name="name"
                        placeholder="Muhammad Ali"
                        required
                        value={fields.name}
                        onChange={handleChange}
                        className="w-full rounded-xl px-4 py-3 text-sm outline-none"
                        style={{ border: '2px solid #F0E6D3', backgroundColor: 'white', color: '#1C1007' }}
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-bold mb-2" style={{ color: '#1C1007' }}>
                        Phone Number <span style={{ color: '#C8705A' }}>*</span>
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        placeholder="+92 300 1234567"
                        required
                        value={fields.phone}
                        onChange={handleChange}
                        className="w-full rounded-xl px-4 py-3 text-sm outline-none"
                        style={{ border: '2px solid #F0E6D3', backgroundColor: 'white', color: '#1C1007' }}
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-bold mb-2" style={{ color: '#1C1007' }}>
                      Email Address
                    </label>
                    <input
                      type="email"
                      name="email"
                      placeholder="your@email.com"
                      value={fields.email}
                      onChange={handleChange}
                      className="w-full rounded-xl px-4 py-3 text-sm outline-none"
                      style={{ border: '2px solid #F0E6D3', backgroundColor: 'white', color: '#1C1007' }}
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-bold mb-2" style={{ color: '#1C1007' }}>
                      Subject <span style={{ color: '#C8705A' }}>*</span>
                    </label>
                    <select
                      name="subject"
                      required
                      value={fields.subject}
                      onChange={handleChange}
                      className="w-full rounded-xl px-4 py-3 text-sm outline-none"
                      style={{ border: '2px solid #F0E6D3', backgroundColor: 'white', color: fields.subject ? '#1C1007' : '#7C6B5A' }}
                    >
                      <option value="" disabled>Select a subject...</option>
                      <option value="Admission Inquiry">Admission Inquiry</option>
                      <option value="Visiting a Resident">Visiting a Resident</option>
                      <option value="Donation">Donation</option>
                      <option value="Medical Query">Medical Query</option>
                      <option value="Volunteering">Volunteering</option>
                      <option value="General Inquiry">General Inquiry</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-bold mb-2" style={{ color: '#1C1007' }}>
                      Message <span style={{ color: '#C8705A' }}>*</span>
                    </label>
                    <textarea
                      name="message"
                      rows={5}
                      placeholder="How can we help you? Please include any relevant details..."
                      required
                      value={fields.message}
                      onChange={handleChange}
                      className="w-full rounded-xl px-4 py-3 text-sm outline-none resize-none"
                      style={{ border: '2px solid #F0E6D3', backgroundColor: 'white', color: '#1C1007' }}
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="btn-gold w-full text-center"
                    style={{ opacity: loading ? 0.7 : 1 }}
                  >
                    {loading ? 'Sending...' : 'Send Message'}
                  </button>

                  <p className="text-xs text-center" style={{ color: '#7C6B5A' }}>
                    We typically respond within 24 hours. For urgent matters, please call us directly.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}

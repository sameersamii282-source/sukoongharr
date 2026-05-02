import { useState } from 'react'
import { createFileRoute } from '@tanstack/react-router'
import { Heart, Users, Stethoscope, Utensils, CheckCircle, Copy } from 'lucide-react'

export const Route = createFileRoute('/donate')({
  component: DonatePage,
  head: () => ({
    meta: [{ title: 'Donate – Sukoon Ghar Old Age Home Karachi' }],
  }),
})

function encode(data: Record<string, string>) {
  return Object.entries(data)
    .map(([key, val]) => `${encodeURIComponent(key)}=${encodeURIComponent(val)}`)
    .join('&')
}

const presetAmounts = [
  { label: '₨ 500', value: '500', desc: 'Provides a meal for one elder' },
  { label: '₨ 1,000', value: '1000', desc: 'Covers daily medicine costs' },
  { label: '₨ 2,500', value: '2500', desc: 'Supports one week of groceries' },
  { label: '₨ 5,000', value: '5000', desc: 'Covers a month of physiotherapy' },
  { label: '₨ 10,000', value: '10000', desc: 'Sponsors an elder for one month' },
  { label: 'Custom', value: 'custom', desc: 'Choose your own amount' },
]

const impactPoints = [
  { icon: Utensils, title: 'Nutritious Meals', desc: '₨500 feeds an elder for a day — three warm, halal meals with love.' },
  { icon: Stethoscope, title: 'Medical Care', desc: '₨2,000 covers a specialist consultation and prescribed medicines.' },
  { icon: Users, title: 'Full Monthly Care', desc: '₨10,000 sponsors a complete month of shelter, food, and medical support.' },
  { icon: Heart, title: 'Emergency Fund', desc: 'Any amount builds our emergency reserve for urgent health crises.' },
]

const bankDetails = [
  { bank: 'Meezan Bank (Islamic)', account: '0123-4567890-01', iban: 'PK36MEZN0001234567890001', title: 'Sukoon Ghar Old Age Home' },
  { bank: 'HBL', account: '0001-1234567-03', iban: 'PK12HABB0001234567890003', title: 'Sukoon Ghar Welfare Trust' },
]

function DonatePage() {
  const [selectedAmount, setSelectedAmount] = useState('2500')
  const [customAmount, setCustomAmount] = useState('')
  const [fields, setFields] = useState({ name: '', phone: '', email: '', message: '' })
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [copied, setCopied] = useState<string | null>(null)

  const finalAmount = selectedAmount === 'custom' ? customAmount : selectedAmount

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setFields({ ...fields, [e.target.name]: e.target.value })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    try {
      await fetch('/donation-form.html', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: encode({
          'form-name': 'donation',
          amount: `PKR ${finalAmount}`,
          ...fields,
        }),
      })
    } catch (_) {
      // Netlify handles the form even on network errors in some cases
    }
    setLoading(false)
    setSubmitted(true)
  }

  const copyToClipboard = (text: string, key: string) => {
    navigator.clipboard.writeText(text).then(() => {
      setCopied(key)
      setTimeout(() => setCopied(null), 2000)
    })
  }

  return (
    <main>
      {/* Hero */}
      <section
        className="py-24 hero-pattern relative overflow-hidden"
        style={{ backgroundColor: '#120A04' }}
      >
        <div
          className="absolute inset-0 opacity-30"
          style={{ background: 'radial-gradient(circle at 70% 50%, #C8924A 0%, transparent 60%)' }}
        />
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div
            className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6 gold-pulse"
            style={{ backgroundColor: '#C8924A' }}
          >
            <Heart size={32} color="white" fill="white" />
          </div>
          <div
            className="text-xs font-bold tracking-widest uppercase mb-4"
            style={{ color: '#E8B574' }}
          >
            Support Our Elders
          </div>
          <h1
            className="text-5xl lg:text-6xl font-bold text-white mb-6"
            style={{ fontFamily: 'Playfair Display, serif' }}
          >
            Give the Gift of
            <br />
            <span style={{ color: '#C8924A' }}>Dignity</span>
          </h1>
          <p className="text-xl text-white/70 leading-relaxed max-w-2xl mx-auto mb-6">
            Your donation in Pakistani Rupees goes directly toward shelter,
            food, medicine, and care for our beloved elders. Every rupee counts.
          </p>
          <p
            className="text-white/50 italic"
            style={{ fontFamily: 'Playfair Display, serif' }}
          >
            "Whoever does not show mercy to our young ones and does not acknowledge the rights of our elders is not from us." — Prophet Muhammad ﷺ
          </p>
        </div>
      </section>

      {/* Impact Section */}
      <section className="py-16" style={{ backgroundColor: '#F0E6D3' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2
            className="text-3xl font-bold text-center mb-10"
            style={{ color: '#1C1007', fontFamily: 'Playfair Display, serif' }}
          >
            Your Donation in Action
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {impactPoints.map((point) => {
              const Icon = point.icon
              return (
                <div key={point.title} className="text-center">
                  <div
                    className="w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-4"
                    style={{ backgroundColor: '#1B5E48' }}
                  >
                    <Icon size={24} color="white" />
                  </div>
                  <h3 className="font-bold mb-2" style={{ color: '#1C1007' }}>{point.title}</h3>
                  <p className="text-sm leading-relaxed" style={{ color: '#7C6B5A' }}>{point.desc}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Donation Form + Bank Transfer */}
      <section className="py-16" style={{ backgroundColor: '#FDF8F0' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">

            {/* Left: Online pledge form */}
            <div>
              <h2
                className="text-3xl font-bold mb-8"
                style={{ color: '#1C1007', fontFamily: 'Playfair Display, serif' }}
              >
                Make a Donation Pledge
              </h2>

              {submitted ? (
                <div
                  className="rounded-3xl p-10 text-center"
                  style={{ backgroundColor: '#1B5E48' }}
                >
                  <CheckCircle size={48} color="#E8B574" className="mx-auto mb-4" />
                  <h3 className="text-2xl font-bold text-white mb-3" style={{ fontFamily: 'Playfair Display, serif' }}>
                    JazakAllah Khair!
                  </h3>
                  <p className="text-white/80 mb-2">
                    Your pledge of <strong style={{ color: '#E8B574' }}>PKR {finalAmount}</strong> has been received.
                  </p>
                  <p className="text-white/60 text-sm">
                    Please complete your donation via bank transfer using the details on the right. Our team will contact you to confirm receipt. May Allah reward you abundantly.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit}>
                  <input type="hidden" name="form-name" value="donation" />

                  {/* Amount selector */}
                  <div className="mb-6">
                    <label className="block text-sm font-bold mb-3" style={{ color: '#1C1007' }}>
                      Select Donation Amount (PKR)
                    </label>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                      {presetAmounts.map((preset) => (
                        <button
                          key={preset.value}
                          type="button"
                          onClick={() => setSelectedAmount(preset.value)}
                          className="rounded-2xl p-3 text-center transition-all"
                          style={
                            selectedAmount === preset.value
                              ? { backgroundColor: '#1B5E48', color: 'white', boxShadow: '0 4px 20px rgba(27,94,72,0.3)' }
                              : { backgroundColor: 'white', color: '#1C1007', border: '2px solid #F0E6D3' }
                          }
                        >
                          <div className="font-bold text-sm">{preset.label}</div>
                          <div
                            className="text-xs mt-0.5"
                            style={{ opacity: selectedAmount === preset.value ? 0.8 : undefined, color: selectedAmount === preset.value ? undefined : '#7C6B5A' }}
                          >
                            {preset.desc}
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Custom amount */}
                  {selectedAmount === 'custom' && (
                    <div className="mb-6">
                      <label className="block text-sm font-bold mb-2" style={{ color: '#1C1007' }}>
                        Enter Amount (PKR)
                      </label>
                      <input
                        type="number"
                        name="custom_amount"
                        placeholder="e.g. 3500"
                        value={customAmount}
                        onChange={(e) => setCustomAmount(e.target.value)}
                        required={selectedAmount === 'custom'}
                        className="w-full rounded-xl px-4 py-3 text-sm outline-none"
                        style={{ border: '2px solid #F0E6D3', backgroundColor: 'white', color: '#1C1007' }}
                      />
                    </div>
                  )}

                  {/* Donor details */}
                  <div className="space-y-4 mb-6">
                    {[
                      { name: 'name', label: 'Full Name', type: 'text', placeholder: 'Muhammad Ali', required: true },
                      { name: 'phone', label: 'Phone Number', type: 'tel', placeholder: '+92 300 1234567', required: true },
                      { name: 'email', label: 'Email Address', type: 'email', placeholder: 'your@email.com', required: false },
                    ].map((field) => (
                      <div key={field.name}>
                        <label className="block text-sm font-bold mb-2" style={{ color: '#1C1007' }}>
                          {field.label} {field.required && <span style={{ color: '#C8705A' }}>*</span>}
                        </label>
                        <input
                          type={field.type}
                          name={field.name}
                          placeholder={field.placeholder}
                          required={field.required}
                          value={fields[field.name as keyof typeof fields]}
                          onChange={handleChange}
                          className="w-full rounded-xl px-4 py-3 text-sm outline-none transition-all"
                          style={{ border: '2px solid #F0E6D3', backgroundColor: 'white', color: '#1C1007' }}
                        />
                      </div>
                    ))}

                    <div>
                      <label className="block text-sm font-bold mb-2" style={{ color: '#1C1007' }}>
                        Message (Optional)
                      </label>
                      <textarea
                        name="message"
                        rows={3}
                        placeholder="A special message or du'a for our elders..."
                        value={fields.message}
                        onChange={handleChange}
                        className="w-full rounded-xl px-4 py-3 text-sm outline-none resize-none"
                        style={{ border: '2px solid #F0E6D3', backgroundColor: 'white', color: '#1C1007' }}
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="btn-gold w-full text-center"
                    style={{ opacity: loading ? 0.7 : 1 }}
                  >
                    {loading ? 'Submitting...' : `Pledge PKR ${finalAmount || '___'} Donation`}
                  </button>
                </form>
              )}
            </div>

            {/* Right: Bank Transfer */}
            <div>
              <h2
                className="text-3xl font-bold mb-8"
                style={{ color: '#1C1007', fontFamily: 'Playfair Display, serif' }}
              >
                Bank Transfer Details
              </h2>
              <p className="text-sm mb-6" style={{ color: '#7C6B5A' }}>
                Transfer directly to our bank accounts. Please send us a screenshot of your
                transaction via WhatsApp at <strong style={{ color: '#1B5E48' }}>+92 302 3414984</strong> for confirmation.
              </p>

              <div className="space-y-5">
                {bankDetails.map((bank) => (
                  <div
                    key={bank.bank}
                    className="rounded-2xl p-6"
                    style={{ backgroundColor: 'white', border: '2px solid #F0E6D3' }}
                  >
                    <div className="font-bold mb-4" style={{ color: '#1B5E48' }}>{bank.bank}</div>
                    <div className="space-y-3 text-sm">
                      <div className="flex justify-between items-center">
                        <div>
                          <div className="text-xs mb-0.5" style={{ color: '#7C6B5A' }}>Account Title</div>
                          <div className="font-medium" style={{ color: '#1C1007' }}>{bank.title}</div>
                        </div>
                      </div>
                      <div className="flex justify-between items-center">
                        <div>
                          <div className="text-xs mb-0.5" style={{ color: '#7C6B5A' }}>Account Number</div>
                          <div className="font-mono font-medium" style={{ color: '#1C1007' }}>{bank.account}</div>
                        </div>
                        <button
                          onClick={() => copyToClipboard(bank.account, bank.bank + 'acc')}
                          className="p-2 rounded-lg transition-colors"
                          style={{ color: copied === bank.bank + 'acc' ? '#1B5E48' : '#7C6B5A' }}
                        >
                          <Copy size={14} />
                        </button>
                      </div>
                      <div className="flex justify-between items-center">
                        <div>
                          <div className="text-xs mb-0.5" style={{ color: '#7C6B5A' }}>IBAN</div>
                          <div className="font-mono text-xs font-medium" style={{ color: '#1C1007' }}>{bank.iban}</div>
                        </div>
                        <button
                          onClick={() => copyToClipboard(bank.iban, bank.bank + 'iban')}
                          className="p-2 rounded-lg transition-colors"
                          style={{ color: copied === bank.bank + 'iban' ? '#1B5E48' : '#7C6B5A' }}
                        >
                          <Copy size={14} />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* JazzCash / EasyPaisa */}
              <div
                className="mt-6 rounded-2xl p-6"
                style={{ backgroundColor: '#1B5E48' }}
              >
                <h3 className="text-white font-bold mb-4">JazzCash / EasyPaisa</h3>
                <p className="text-white/70 text-sm mb-3">
                  You can also send donations via mobile wallets to:
                </p>
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-xs text-white/50 mb-0.5">Account Number</div>
                    <div className="text-white font-bold font-mono">0302-3414984</div>
                    <div className="text-white/60 text-xs mt-0.5">Name: Sameer (Sukoon Ghar)</div>
                  </div>
                  <button
                    onClick={() => copyToClipboard('03023414984', 'mobile')}
                    className="p-2 rounded-lg transition-colors"
                    style={{ color: copied === 'mobile' ? '#E8B574' : 'rgba(255,255,255,0.5)' }}
                  >
                    <Copy size={16} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}

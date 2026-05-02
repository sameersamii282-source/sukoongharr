import { createFileRoute } from '@tanstack/react-router'
import { Stethoscope, Clock, Phone, Award } from 'lucide-react'

export const Route = createFileRoute('/doctors')({
  component: DoctorsPage,
  head: () => ({
    meta: [{ title: 'Our Doctors – Sukoon Ghar Old Age Home Karachi' }],
  }),
})

const doctors = [
  {
    name: 'Dr. Ahmad Raza Khan',
    honorific: 'MBBS, FCPS (Endocrinology)',
    specialty: 'Diabetologist',
    description:
      'Dr. Ahmad Raza has over 15 years of experience managing Type 2 Diabetes and related complications in elderly patients. He develops personalized blood sugar management plans combining medication, diet, and lifestyle guidance tailored to each resident.',
    details: [
      'Type 2 Diabetes management',
      'Insulin therapy & monitoring',
      'Diabetic foot care',
      'Blood sugar diet counseling',
      'HbA1c monitoring & optimization',
    ],
    days: 'Mon, Wed, Fri',
    time: '10:00 AM – 2:00 PM',
    color: '#1B5E48',
    initials: 'AR',
    faith: 'Alhamdulillah, practicing Muslim',
  },
  {
    name: 'Dr. Muhammad Saleem Akhtar',
    honorific: 'MBBS, FCPS (Cardiology)',
    specialty: 'Cardiologist & Lipid Specialist',
    description:
      'Dr. Saleem is a board-certified cardiologist specializing in heart health for seniors. He manages cholesterol levels, hypertension, and coronary artery disease with careful, conservative treatment approaches suited for elderly physiology.',
    details: [
      'Coronary artery disease management',
      'Cholesterol & lipid panel optimization',
      'Hypertension control',
      'Echocardiography interpretation',
      'Heart-healthy lifestyle coaching',
    ],
    days: 'Tue, Thu',
    time: '9:00 AM – 1:00 PM',
    color: '#C8924A',
    initials: 'MS',
    faith: 'Practicing Muslim, Friday prayers observed',
  },
  {
    name: 'Dr. Fatima Noor Siddiqui',
    honorific: 'MBBS, DPT (Gold Medal)',
    specialty: 'Senior Physiotherapist',
    description:
      'Dr. Fatima is an award-winning physiotherapist who specializes in geriatric rehabilitation. She designs individualized exercise programs to restore mobility, prevent falls, and strengthen muscles — helping residents maintain maximum independence.',
    details: [
      'Geriatric mobility rehabilitation',
      'Fall prevention programs',
      'Post-stroke physiotherapy',
      'Arthritis & joint pain management',
      'Strength & balance training',
    ],
    days: 'Mon – Sat',
    time: '8:00 AM – 4:00 PM',
    color: '#2D7A5F',
    initials: 'FN',
    faith: 'Alhamdulillah, practicing Muslimah',
  },
  {
    name: 'Dr. Yusuf Hassan Qureshi',
    honorific: 'MBBS, MD (Internal Medicine)',
    specialty: 'General Physician & Internist',
    description:
      'Dr. Yusuf oversees the overall health and wellbeing of all residents. As the primary care physician, he conducts daily rounds, manages chronic conditions, coordinates specialist referrals, and serves as the first point of medical contact for every elder in our care.',
    details: [
      'Daily resident health rounds',
      'Chronic disease management',
      'Medication review & optimization',
      'Emergency first response',
      'Specialist coordination',
    ],
    days: 'Daily',
    time: '8:00 AM – 6:00 PM',
    color: '#C8705A',
    initials: 'YH',
    faith: 'Practicing Muslim, leads Fajr prayer',
  },
]

function DoctorCard({ doctor }: { doctor: (typeof doctors)[0] }) {
  return (
    <div
      className="rounded-3xl overflow-hidden shadow-lg card-hover"
      style={{ backgroundColor: 'white' }}
    >
      {/* Color header */}
      <div
        className="h-3 w-full"
        style={{ backgroundColor: doctor.color }}
      />

      <div className="p-8">
        {/* Avatar + name */}
        <div className="flex items-start gap-5 mb-6">
          <div
            className="w-20 h-20 rounded-2xl flex items-center justify-center text-white text-2xl font-bold flex-shrink-0"
            style={{
              backgroundColor: doctor.color,
              fontFamily: 'Playfair Display, serif',
            }}
          >
            {doctor.initials}
          </div>
          <div>
            <h3
              className="text-xl font-bold mb-1"
              style={{ color: '#1C1007', fontFamily: 'Playfair Display, serif' }}
            >
              {doctor.name}
            </h3>
            <div className="text-sm font-medium mb-2" style={{ color: '#7C6B5A' }}>
              {doctor.honorific}
            </div>
            <span
              className="inline-block px-3 py-1 rounded-full text-xs font-bold text-white"
              style={{ backgroundColor: doctor.color }}
            >
              {doctor.specialty}
            </span>
          </div>
        </div>

        <p className="text-sm leading-relaxed mb-6" style={{ color: '#4A3728' }}>
          {doctor.description}
        </p>

        {/* Services */}
        <div className="mb-6">
          <div
            className="text-xs font-bold uppercase tracking-wider mb-3"
            style={{ color: '#7C6B5A' }}
          >
            Services
          </div>
          <ul className="space-y-2">
            {doctor.details.map((detail) => (
              <li key={detail} className="flex items-center gap-2 text-sm" style={{ color: '#4A3728' }}>
                <div
                  className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                  style={{ backgroundColor: doctor.color }}
                />
                {detail}
              </li>
            ))}
          </ul>
        </div>

        {/* Schedule */}
        <div
          className="rounded-2xl p-4 flex flex-col sm:flex-row gap-3"
          style={{ backgroundColor: '#FDF8F0' }}
        >
          <div className="flex items-center gap-2 flex-1">
            <Clock size={16} style={{ color: doctor.color }} />
            <div>
              <div className="text-xs font-bold" style={{ color: '#1C1007' }}>
                {doctor.days}
              </div>
              <div className="text-xs" style={{ color: '#7C6B5A' }}>{doctor.time}</div>
            </div>
          </div>
          <div
            className="text-xs px-3 py-1.5 rounded-full font-medium flex items-center gap-1.5"
            style={{ backgroundColor: doctor.color + '20', color: doctor.color }}
          >
            <Award size={12} />
            {doctor.faith}
          </div>
        </div>
      </div>
    </div>
  )
}

function DoctorsPage() {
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
            <Stethoscope size={32} color="#E8B574" />
          </div>
          <div
            className="text-xs font-bold tracking-widest uppercase mb-4"
            style={{ color: '#E8B574' }}
          >
            Our Medical Team
          </div>
          <h1
            className="text-5xl lg:text-6xl font-bold text-white mb-6"
            style={{ fontFamily: 'Playfair Display, serif' }}
          >
            Caring Hands,
            <br />
            <span style={{ color: '#C8924A' }}>Expert Minds</span>
          </h1>
          <p className="text-xl text-white/70 max-w-2xl mx-auto">
            Our qualified Muslim doctors bring both medical expertise and genuine
            compassion to the care of every elder at Sukoon Ghar.
          </p>
        </div>
      </section>

      {/* Doctors grid */}
      <section className="py-24" style={{ backgroundColor: '#FDF8F0' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {doctors.map((doctor) => (
              <DoctorCard key={doctor.name} doctor={doctor} />
            ))}
          </div>
        </div>
      </section>

      {/* Emergency note */}
      <section className="py-16" style={{ backgroundColor: '#F0E6D3' }}>
        <div className="max-w-3xl mx-auto px-4 text-center">
          <Phone size={32} color="#C8924A" className="mx-auto mb-4" />
          <h2
            className="text-3xl font-bold mb-4"
            style={{ color: '#1C1007', fontFamily: 'Playfair Display, serif' }}
          >
            24/7 Medical Support
          </h2>
          <p className="text-lg mb-6" style={{ color: '#4A3728' }}>
            For medical emergencies, our on-duty nurse is available around the
            clock. Dr. Yusuf Hassan is on-call for urgent situations at all hours.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <a
              href="tel:+923023414984"
              className="btn-gold inline-flex items-center justify-center gap-2"
            >
              <Phone size={18} />
              +92 302 3414984
            </a>
            <a
              href="tel:03151141174"
              className="btn-outline inline-flex items-center justify-center gap-2"
              style={{ color: '#1B5E48', borderColor: '#1B5E48' }}
            >
              <Phone size={18} />
              0315 1141174
            </a>
          </div>
        </div>
      </section>
    </main>
  )
}

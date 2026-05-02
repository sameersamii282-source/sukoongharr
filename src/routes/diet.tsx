import { useState } from 'react'
import { createFileRoute, Link } from '@tanstack/react-router'
import { Utensils, AlertCircle, CheckCircle, XCircle } from 'lucide-react'

export const Route = createFileRoute('/diet')({
  component: DietPage,
  head: () => ({
    meta: [{ title: 'Diet & Nutrition – Sukoon Ghar Old Age Home Karachi' }],
  }),
})

type Tab = 'diabetes' | 'heart' | 'general' | 'physiotherapy'

const tabs: { id: Tab; label: string; color: string }[] = [
  { id: 'diabetes', label: 'Diabetes Diet', color: '#1B5E48' },
  { id: 'heart', label: 'Heart & Cholesterol', color: '#C8705A' },
  { id: 'general', label: 'General Senior', color: '#C8924A' },
  { id: 'physiotherapy', label: 'Physiotherapy Recovery', color: '#2D7A5F' },
]

type Meal = { time: string; meal: string; items: string[] }
type DietData = {
  title: string
  subtitle: string
  color: string
  keyPrinciples: string[]
  meals: Meal[]
  avoid: string[]
  tips: string[]
}

const dietPlans: Record<Tab, DietData> = {
  diabetes: {
    title: 'Diabetes Management Diet',
    subtitle: 'Low glycemic, balanced meals to control blood sugar naturally',
    color: '#1B5E48',
    keyPrinciples: [
      'Choose low glycemic index (GI) foods to avoid blood sugar spikes',
      'Eat smaller portions 5–6 times daily instead of 3 large meals',
      'Prioritize fiber-rich vegetables, legumes, and whole grains',
      'Control carbohydrate portions — measure rice and roti servings',
      'Stay well hydrated with plain water and herbal teas',
    ],
    meals: [
      {
        time: 'Early Morning (6–7 AM)',
        meal: 'Pre-Breakfast',
        items: ['Warm water with methi (fenugreek) seeds soaked overnight', 'OR 1 small glass of water with karela (bitter gourd) juice'],
      },
      {
        time: 'Breakfast (8–9 AM)',
        meal: 'Morning Meal',
        items: ['Oatmeal (jaee) cooked in water, with a few almonds', 'OR 2 whole wheat rotis with 1 boiled egg', 'Unsweetened green tea or plain chai (no sugar, no full-cream milk)', '1 small fruit: guava, jamun, or apple (avoid banana & mango)'],
      },
      {
        time: 'Mid-Morning (11 AM)',
        meal: 'Light Snack',
        items: ['A small handful of roasted chickpeas (channa)', 'OR 1 cup low-fat yogurt (dahi) with no sugar', 'Herbal tea (ginger or cinnamon tea)'],
      },
      {
        time: 'Lunch (1–2 PM)',
        meal: 'Main Meal',
        items: ['½ cup brown rice OR 1–2 whole wheat rotis (small)', 'Masoor/moong daal (lentils) — 1 cup, made with minimal oil', 'Sabzi (mixed vegetables): karela, tori, arvi — cooked in 1 tsp oil', 'Plain dahi (yogurt) — 1 small bowl', 'Large fresh salad: cucumber, tomato, onion, lemon juice'],
      },
      {
        time: 'Afternoon (4 PM)',
        meal: 'Evening Snack',
        items: ['Roasted peanuts or 2–3 walnuts', 'OR Thin daliya (cracked wheat) khichdi', 'Unsweetened green or herbal tea'],
      },
      {
        time: 'Dinner (7–8 PM)',
        meal: 'Evening Meal',
        items: ['1–2 whole wheat rotis (thin)', 'Grilled or baked chicken/fish (no frying)', 'Light vegetable sabzi with tomatoes and spinach', 'Thin daal soup or clear chicken broth', 'Avoid eating after 8:30 PM'],
      },
    ],
    avoid: [
      'White rice, maida (refined flour) bread & naan',
      'Sugar, mithai, kheer, halwa, sharbat',
      'Mango, banana, litchi, grapes (high sugar fruits)',
      'Fried foods: samosa, pakora, puri, fried fish',
      'Full-cream milk, malai, butter in excess',
      'Sugary drinks: cola, juices, energy drinks',
      'Excessive salt (increases blood pressure risk)',
    ],
    tips: [
      'Walk for 15–20 minutes after each main meal if possible',
      'Check blood sugar regularly — morning fasting and 2 hours after meals',
      'Methi seeds soaked in water overnight help control fasting sugar',
      'Jamun (black plum) and karela are natural blood sugar helpers',
      'Eat meals at fixed times each day to regulate insulin response',
    ],
  },

  heart: {
    title: 'Heart Health & Cholesterol Diet',
    subtitle: 'Heart-protective meals to lower bad cholesterol and strengthen your heart',
    color: '#C8705A',
    keyPrinciples: [
      'Reduce saturated fats — replace ghee with olive oil or small amounts of mustard oil',
      'Increase omega-3 fatty acids through fish, walnuts, and flaxseeds',
      'Eat 5–7 servings of fruits and vegetables daily',
      'Drastically reduce sodium (namak) to control blood pressure',
      'Choose whole grains over refined carbohydrates',
    ],
    meals: [
      {
        time: 'Early Morning (6–7 AM)',
        meal: 'Pre-Breakfast',
        items: ['Warm water with lemon and a pinch of turmeric (haldi)', 'OR Warm water with 1 tsp apple cider vinegar (excellent for cholesterol)'],
      },
      {
        time: 'Breakfast (8–9 AM)',
        meal: 'Morning Meal',
        items: ['Whole grain oatmeal with 5 almonds and 2 walnuts (heart-healthy omega-3)', 'OR 2 egg whites (omelette with spinach and tomato, no yolk if cholesterol is very high)', '1 glass freshly squeezed orange juice (no added sugar)', 'Green or white tea (no sugar)'],
      },
      {
        time: 'Mid-Morning (11 AM)',
        meal: 'Heart-Healthy Snack',
        items: ['A small apple or pear with skin', 'OR 1 tbsp flaxseeds (alsi) mixed in water', '3–4 walnuts (akhrot) — best heart-healthy nut'],
      },
      {
        time: 'Lunch (1–2 PM)',
        meal: 'Main Meal',
        items: ['1 cup brown rice or 2 thin whole wheat rotis', 'Grilled or baked machli (fish): rohu, pomfret, or salmon — twice a week minimum', 'Chana or rajma (beans) — rich in soluble fiber that lowers LDL', 'Saag, palak, or mixed green sabzi cooked with minimal oil', 'Fresh salad with olive oil and lemon dressing (no cream)'],
      },
      {
        time: 'Afternoon (4 PM)',
        meal: 'Snack',
        items: ['A handful of mixed unsalted nuts (almonds, walnuts)', 'OR 1 cup herbal tea with 2 whole grain crackers', 'Fresh fruit: pomegranate, guava, or strawberries'],
      },
      {
        time: 'Dinner (7–8 PM)',
        meal: 'Light Evening Meal',
        items: ['Light vegetable soup (no cream, low sodium)', '1–2 thin whole wheat rotis', 'Steamed or sautéed vegetables: broccoli, carrots, peas', 'Small portion of daal (no tadka in excess ghee)', 'Warm skimmed milk before sleep (optional, no sugar)'],
      },
    ],
    avoid: [
      'Ghee, makhan (butter), and vanaspati in excess',
      'Red meat (beef, mutton) — maximum once per week',
      'Fried foods: pakora, samosa, fried chicken, chips',
      'Full-fat dairy: cream, malai, paneer in large amounts',
      'Organ meats: brain, kidney, liver (very high cholesterol)',
      'Excessive salt in cooking and at the table',
      'Coconut oil and palm oil (saturated fats)',
      'Commercial biscuits, cakes, and packaged snacks',
    ],
    tips: [
      'Fish is your best friend — aim for grilled fish 3 times per week',
      'Walnuts and almonds daily are proven to reduce LDL cholesterol',
      'Walking 30 minutes daily is as effective as many cholesterol medications',
      'Reduce stress — chronic stress significantly worsens heart disease',
      'Monitor blood pressure daily if you have hypertension',
      'Garlic (lehsun) added to food helps lower cholesterol naturally',
    ],
  },

  general: {
    title: 'General Senior Wellness Diet',
    subtitle: 'Balanced, soft, and nutritious meals designed for elderly health and vitality',
    color: '#C8924A',
    keyPrinciples: [
      'Prioritize calcium and vitamin D for strong bones and fracture prevention',
      'High protein intake to prevent muscle loss (sarcopenia)',
      'Soft, easily chewable foods to accommodate dental health',
      'Stay well hydrated — seniors often lose the sense of thirst',
      'Iron-rich foods to prevent anemia, common in the elderly',
    ],
    meals: [
      {
        time: 'Early Morning (6–7 AM)',
        meal: 'Morning Start',
        items: ['Warm milk with a pinch of haldi (turmeric) and honey', 'OR Warm water with a soaked dried fig (anjeer) — excellent for digestion'],
      },
      {
        time: 'Breakfast (8–9 AM)',
        meal: 'Morning Meal',
        items: ['Daliya (broken wheat porridge) cooked soft with milk', 'OR Khichdi (rice + moong daal) — easy to digest and nutritious', '1 boiled egg or 1 cup warm milk', '1 banana or soft fruit of choice', 'Chai with a little sugar and milk (if no diabetes)'],
      },
      {
        time: 'Mid-Morning (11 AM)',
        meal: 'Snack',
        items: ['2–3 soaked almonds and 1–2 walnuts', 'OR 1 cup yogurt (dahi) with a drizzle of honey', 'Soft seasonal fruit: papaya, melon, or chikoo'],
      },
      {
        time: 'Lunch (1–2 PM)',
        meal: 'Main Meal',
        items: ['Soft cooked rice (½ cup) or 2 thin rotis', 'Daal (any variety): moong, masoor, or chana', 'Cooked sabzi (soft-cooked): aloo, gourd, spinach', 'Plain yogurt — important for gut health and calcium', 'A small piece of fish or soft chicken (boiled or baked)', 'Fresh salad if teeth allow, or soft tomato/cucumber'],
      },
      {
        time: 'Afternoon (4 PM)',
        meal: 'Tea Time',
        items: ['1 cup chai with milk', 'Soft biscuits (marie or digestive) or toast', 'OR Fresh fruit: papaya, mango (seasonal), or banana'],
      },
      {
        time: 'Dinner (7–8 PM)',
        meal: 'Light Evening Meal',
        items: ['Khichdi or light daal chawal — easy on the stomach', 'OR 1–2 rotis with sabzi and yogurt', 'Warm milk with haldi before bed — promotes sleep and immunity', 'Keep dinner light to aid digestion and sleep quality'],
      },
    ],
    avoid: [
      'Very hard or crunchy foods that strain teeth and jaw',
      'Excessive salt — increases blood pressure risk',
      'Very spicy foods — can irritate stomach lining',
      'Raw, undercooked foods — risk of foodborne illness',
      'Alcohol (completely forbidden in Islam and harmful for seniors)',
      'Very hot beverages — risk of burns and esophageal damage',
      'Carbonated drinks — cause bloating and digestive discomfort',
    ],
    tips: [
      'Drink 6–8 glasses of water daily — set reminders if needed',
      'Eat small meals every 3–4 hours rather than large meals',
      'Calcium-rich foods: dahi, milk, paneer, leafy greens (daily)',
      'Vitamin D: 15 minutes of morning sunlight is crucial for bone health',
      'Iron from daal + vitamin C from lemon together improve iron absorption',
      'Soaked dry fruits (anjeer, khajoor, akhrot) are excellent daily snacks',
    ],
  },

  physiotherapy: {
    title: 'Physiotherapy Recovery Diet',
    subtitle: 'Muscle-building, anti-inflammatory nutrition to speed rehabilitation',
    color: '#2D7A5F',
    keyPrinciples: [
      'High protein intake is essential — muscles need protein to repair and grow',
      'Anti-inflammatory foods reduce pain, swelling, and stiffness',
      'Calcium + Vitamin D together for bone healing and strength',
      'Collagen-rich foods support joint and tendon recovery',
      'Stay hydrated — hydrated muscles are more flexible and less prone to cramps',
    ],
    meals: [
      {
        time: 'Early Morning (6–7 AM)',
        meal: 'Recovery Start',
        items: ['Warm milk with haldi, black pepper, and a little honey (golden milk)', 'This combination is a powerful natural anti-inflammatory'],
      },
      {
        time: 'Breakfast (8–9 AM)',
        meal: 'Protein-Rich Morning',
        items: ['2–3 eggs: boiled, scrambled, or omelette (high quality protein)', 'Whole wheat toast or 2 thin rotis', '1 cup warm milk or low-fat yogurt', 'A banana (potassium prevents muscle cramps)', 'Green tea (anti-inflammatory antioxidants)'],
      },
      {
        time: 'Mid-Morning (11 AM)',
        meal: 'Muscle Recovery Snack',
        items: ['Protein-rich snack: roasted chickpeas or boiled eggs', 'OR Peanut butter on whole grain toast', '5 almonds + 2 walnuts (anti-inflammatory omega-3)', 'Fresh fruit: orange or kiwi (vitamin C for collagen synthesis)'],
      },
      {
        time: 'Lunch (1–2 PM)',
        meal: 'Main Recovery Meal',
        items: ['Generous portion of chicken or fish — baked, boiled, or grilled (NOT fried)', 'Brown rice (½ cup) or 2 rotis', 'Dal or beans: chana, rajma, moong — additional plant protein', 'Saag, palak, or broccoli — anti-inflammatory and iron-rich', 'Dahi + lemon salad (vitamin C enhances calcium absorption)'],
      },
      {
        time: 'Afternoon (4 PM)',
        meal: 'Post-Exercise Snack',
        items: ['Banana with a glass of warm milk — ideal muscle recovery combination', 'OR Dates (khajoor) with milk — natural sugars for energy + calcium', 'Herbal tea: ginger or turmeric tea (reduces inflammation and pain)'],
      },
      {
        time: 'Dinner (7–8 PM)',
        meal: 'Repair & Rest Meal',
        items: ['Bone broth soup (paya broth/yakhni) — collagen for joints', 'Grilled chicken or soft fish', '2 rotis or soft rice', 'Steamed or soft-cooked vegetables', 'Warm milk with haldi before bed — repairs overnight while sleeping'],
      },
    ],
    avoid: [
      'Fried and processed foods — increase inflammation and slow healing',
      'Excessive sugar — promotes inflammatory processes in the body',
      'Alcohol — completely forbidden and severely impairs muscle recovery',
      'Very salty foods — cause water retention and increase blood pressure',
      'Carbonated drinks — cause calcium loss from bones',
      'Processed meats (hot dogs, sausages) — pro-inflammatory',
    ],
    tips: [
      'Protein at every meal: aim for at least 25–30g protein per meal',
      'Ginger and haldi (turmeric) are nature\'s best anti-inflammatories — use daily',
      'Paya (bone broth/trotters soup) is excellent for joint health and collagen',
      'Vitamin D from morning sunlight + calcium from dairy = strong bones',
      'Stay hydrated — dehydrated muscles cramp more and heal slower',
      'Omega-3 from fish and walnuts reduces joint inflammation significantly',
      'Never skip the physiotherapy sessions — diet and exercise work together',
    ],
  },
}

function MealCard({ meal }: { meal: Meal }) {
  return (
    <div
      className="rounded-2xl p-5 mb-4"
      style={{ backgroundColor: '#FDF8F0', border: '1px solid #F0E6D3' }}
    >
      <div className="flex items-start justify-between mb-3">
        <div>
          <div className="font-bold text-sm" style={{ color: '#1C1007' }}>{meal.meal}</div>
          <div className="text-xs" style={{ color: '#7C6B5A' }}>{meal.time}</div>
        </div>
        <Utensils size={16} style={{ color: '#C8924A' }} className="mt-1" />
      </div>
      <ul className="space-y-1.5">
        {meal.items.map((item) => (
          <li key={item} className="flex items-start gap-2 text-sm" style={{ color: '#4A3728' }}>
            <CheckCircle size={14} className="mt-0.5 flex-shrink-0" style={{ color: '#1B5E48' }} />
            {item}
          </li>
        ))}
      </ul>
    </div>
  )
}

function DietPage() {
  const [activeTab, setActiveTab] = useState<Tab>('diabetes')
  const plan = dietPlans[activeTab]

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
            <Utensils size={32} color="#E8B574" />
          </div>
          <div
            className="text-xs font-bold tracking-widest uppercase mb-4"
            style={{ color: '#E8B574' }}
          >
            Nutrition & Wellness
          </div>
          <h1
            className="text-5xl lg:text-6xl font-bold text-white mb-6"
            style={{ fontFamily: 'Playfair Display, serif' }}
          >
            Diet & Nutrition
            <br />
            <span style={{ color: '#C8924A' }}>Plans</span>
          </h1>
          <p className="text-xl text-white/70 max-w-2xl mx-auto">
            Carefully designed diet plans for our elders, tailored to their
            specific health conditions — using familiar Pakistani foods and halal
            ingredients.
          </p>
        </div>
      </section>

      {/* Tab selector */}
      <div style={{ backgroundColor: '#F0E6D3' }} className="py-8 sticky top-16 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-3 justify-center">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className="px-5 py-3 rounded-full text-sm font-bold transition-all"
                style={
                  activeTab === tab.id
                    ? { backgroundColor: tab.color, color: 'white', boxShadow: '0 4px 20px rgba(0,0,0,0.2)' }
                    : { backgroundColor: 'white', color: '#4A3728', border: '2px solid #F0E6D3' }
                }
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Diet plan content */}
      <section className="py-16" style={{ backgroundColor: '#FDF8F0' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Plan header */}
          <div className="mb-12 text-center">
            <div
              className="inline-block px-4 py-1.5 rounded-full text-sm font-bold text-white mb-4"
              style={{ backgroundColor: plan.color }}
            >
              {tabs.find((t) => t.id === activeTab)?.label}
            </div>
            <h2
              className="text-3xl lg:text-4xl font-bold mb-3"
              style={{ color: '#1C1007', fontFamily: 'Playfair Display, serif' }}
            >
              {plan.title}
            </h2>
            <p className="text-lg" style={{ color: '#7C6B5A' }}>{plan.subtitle}</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Meals column */}
            <div className="lg:col-span-2">
              <h3
                className="text-xl font-bold mb-6"
                style={{ color: '#1C1007', fontFamily: 'Playfair Display, serif' }}
              >
                Daily Meal Plan
              </h3>
              {plan.meals.map((meal) => (
                <MealCard key={meal.time} meal={meal} />
              ))}
            </div>

            {/* Right column: Principles, Avoid, Tips */}
            <div className="space-y-8">
              {/* Key principles */}
              <div
                className="rounded-3xl p-6"
                style={{ backgroundColor: plan.color + '12' }}
              >
                <h3
                  className="text-lg font-bold mb-4"
                  style={{ color: '#1C1007', fontFamily: 'Playfair Display, serif' }}
                >
                  Key Principles
                </h3>
                <ul className="space-y-3">
                  {plan.keyPrinciples.map((p) => (
                    <li key={p} className="flex items-start gap-2 text-sm" style={{ color: '#4A3728' }}>
                      <CheckCircle size={14} className="mt-0.5 flex-shrink-0" style={{ color: plan.color }} />
                      {p}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Foods to avoid */}
              <div
                className="rounded-3xl p-6"
                style={{ backgroundColor: '#fff5f3' }}
              >
                <h3
                  className="text-lg font-bold mb-4"
                  style={{ color: '#1C1007', fontFamily: 'Playfair Display, serif' }}
                >
                  Foods to Avoid
                </h3>
                <ul className="space-y-3">
                  {plan.avoid.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm" style={{ color: '#4A3728' }}>
                      <XCircle size={14} className="mt-0.5 flex-shrink-0" style={{ color: '#C8705A' }} />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Expert tips */}
              <div
                className="rounded-3xl p-6"
                style={{ backgroundColor: '#f0f9f4' }}
              >
                <h3
                  className="text-lg font-bold mb-4"
                  style={{ color: '#1C1007', fontFamily: 'Playfair Display, serif' }}
                >
                  Expert Tips
                </h3>
                <ul className="space-y-3">
                  {plan.tips.map((tip) => (
                    <li key={tip} className="flex items-start gap-2 text-sm" style={{ color: '#4A3728' }}>
                      <AlertCircle size={14} className="mt-0.5 flex-shrink-0" style={{ color: '#2D7A5F' }} />
                      {tip}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Disclaimer */}
          <div
            className="mt-12 rounded-2xl p-6 text-center text-sm"
            style={{ backgroundColor: '#F0E6D3', color: '#7C6B5A' }}
          >
            <strong style={{ color: '#1C1007' }}>Medical Disclaimer:</strong>{' '}
            These diet plans are general guidelines. Each resident's plan is
            individually reviewed and approved by our specialist doctors. Always
            follow the specific dietary instructions given by your physician.{' '}
            <Link to="/doctors" style={{ color: '#1B5E48' }} className="font-bold">
              Consult our doctors
            </Link>{' '}
            for personalized advice.
          </div>
        </div>
      </section>
    </main>
  )
}

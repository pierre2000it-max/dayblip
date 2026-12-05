"use client"
import Link from "next/link"

const tools = [
  { emoji: "🧬", title: "Life Expectancy", desc: "Statistical estimate based on lifestyle", href: "/health/life-expectancy" },
  { emoji: "⚖️", title: "BMI Calculator", desc: "Calculate your body mass index", href: "/health/bmi-calculator" },
  { emoji: "🚬", title: "Habit Cost Calculator", desc: "How much has your habit cost you?", href: "/health/habit-cost" },
  { emoji: "🛡️", title: "Life Insurance Needs",   desc: "Calculate your coverage needs",           href: "/health/life-insurance" },
  { emoji: "🍎", title: "Calorie Calculator",      desc: "Daily calorie needs for your goals",       href: "/health/calorie-calculator" },
  { emoji: "💧", title: "Water Intake Calculator", desc: "How much water you need per day",          href: "/health/water-intake" },
  { emoji: "❤️", title: "Heart Rate Zones",        desc: "Target heart rate zones for exercise",     href: "/health/heart-rate" },
  { emoji: "🍺", title: "Alcohol Cost Calculator", desc: "True financial cost of drinking habits",   href: "/health/alcohol-cost" },
  { emoji: "🤰", title: "Pregnancy Due Date",       desc: "When is your baby due?",                   href: "/health/due-date-calculator" },
  { emoji: "💪", title: "Body Fat Calculator",      desc: "Calculate body fat % with measuring tape", href: "/health/body-fat" },
  { emoji: "🥩", title: "Macro Calculator",         desc: "Daily protein carbs and fat targets",      href: "/health/macro-calculator" },
  { emoji: "😴", title: "Sleep Calculator",         desc: "Best bedtime based on sleep cycles",       href: "/health/sleep-calculator" },
]

export default function HealthPage() {
  return (
    <div className="min-h-screen bg-[#1a1a2e]">
      <section className="px-6 py-20 text-center" style={{ background: "linear-gradient(135deg,#1a1a2e 0%,#0f3460 100%)" }}>
        <div className="mx-auto max-w-[700px]">
          <div className="mb-4 text-5xl">❤️</div>
          <h1 className="mb-3 text-4xl font-bold text-white md:text-5xl">Health Calculators</h1>
          <p className="text-lg text-[#a8a8b3]">Understand your health numbers and make informed decisions</p>
        </div>
      </section>
      <section className="bg-[#16213e] px-6 py-16">
        <div className="mx-auto max-w-[800px]">
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {tools.map(t => (
              <Link key={t.href} href={t.href} className="flex flex-col gap-2 rounded-xl border border-[#0f3460] bg-[#1a1a2e] p-6 text-center transition-all hover:border-[#e94560]">
                <span className="text-4xl">{t.emoji}</span>
                <span className="font-bold text-white">{t.title}</span>
                <span className="text-sm text-[#a8a8b3]">{t.desc}</span>
              </Link>
            ))}
          </div>
          <div className="mt-10 rounded-xl border border-yellow-500/30 bg-yellow-900/20 p-5 text-center">
            <p className="text-yellow-300 font-semibold">⚠️ Medical Disclaimer</p>
            <p className="text-[#a8a8b3] text-sm mt-1">Health calculators are for educational purposes only and are not medical advice. Consult a qualified healthcare provider for medical guidance.</p>
          </div>
        </div>
      </section>
      <section className="bg-[#1a1a2e] px-6 py-14">
        <div className="mx-auto max-w-[800px]">
          <h2 className="mb-4 text-2xl font-bold text-white">What each calculator does</h2>
          <p className="mb-4 text-[#a8a8b3] leading-relaxed">Body numbers: the BMI, Body Fat, Calorie, and Macro calculators estimate a body mass index, a body fat percentage from tape measurements, daily calorie needs, and protein, carb, and fat targets. They use standard formulas and your inputs. They are estimates, and BMI in particular doesn&apos;t separate muscle from fat.</p>
          <p className="mb-4 text-[#a8a8b3] leading-relaxed">Daily habits: the Water Intake, Sleep, and Heart Rate Zones calculators turn your age, weight, or wake time into practical targets: how much to drink, which bedtimes line up with sleep cycles, and which heart rate ranges fit different kinds of exercise.</p>
          <p className="mb-4 text-[#a8a8b3] leading-relaxed">Long-term planning: Life Expectancy gives a statistical estimate from lifestyle inputs, Life Insurance Needs estimates how much coverage your household would need, and the Pregnancy Due Date calculator projects a due date from your last period or conception date.</p>
          <p className="mb-4 text-[#a8a8b3] leading-relaxed">Money and health: the Habit Cost and Alcohol Cost calculators show what a regular habit adds up to over months and years, so you can weigh it against other goals. They measure money only, not health effects.</p>
          <h3 className="mb-2 mt-6 text-lg font-bold text-white">Related tools and guides</h3>
          <ul className="list-disc space-y-1 pl-5 text-[#a8a8b3]">
              <li><Link href="/finance/net-worth" className="text-[#e94560] hover:underline">Net Worth Calculator: see how habits and savings fit your whole picture</Link></li>
              <li><Link href="/finance/compound-interest" className="text-[#e94560] hover:underline">Compound Interest Calculator: what a monthly habit cost could grow to if saved</Link></li>
              <li><Link href="/blog/how-to-build-emergency-fund" className="text-[#e94560] hover:underline">How to Build an Emergency Fund: a buffer for medical bills and surprises</Link></li>
              <li><Link href="/tools/life-insurance-calculator" className="text-[#e94560] hover:underline">Life Insurance Calculator: a fuller coverage estimate</Link></li>
          </ul>
        </div>
      </section>
    </div>
  )
}

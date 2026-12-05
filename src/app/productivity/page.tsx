"use client"
import Link from "next/link"

const tools = [
  { emoji: "⏰", title: "Work Hours Calculator", desc: "How many hours have you worked in your career?", href: "/productivity/work-hours" },
  { emoji: "💸", title: "Meeting Cost Calculator", desc: "What do your meetings really cost?", href: "/productivity/meeting-cost" },
  { emoji: "💰", title: "Salary Calculator", desc: "Convert between hourly, monthly and annual pay", href: "/productivity/salary-calculator" },
]

export default function ProductivityPage() {
  return (
    <div className="min-h-screen bg-[#1a1a2e]">
      <section className="px-6 py-20 text-center" style={{ background: "linear-gradient(135deg,#1a1a2e 0%,#0f3460 100%)" }}>
        <div className="mx-auto max-w-[700px]">
          <div className="mb-4 text-5xl">⚡</div>
          <h1 className="mb-3 text-4xl font-bold text-white md:text-5xl">Productivity Calculators</h1>
          <p className="text-lg text-[#a8a8b3]">Understand the real value of your time and work</p>
        </div>
      </section>
      <section className="bg-[#16213e] px-6 py-16">
        <div className="mx-auto max-w-[800px]">
          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {tools.map(t => (
              <Link key={t.href} href={t.href} className="flex flex-col gap-2 rounded-xl border border-[#0f3460] bg-[#1a1a2e] p-6 text-center transition-all hover:border-[#e94560]">
                <span className="text-4xl">{t.emoji}</span>
                <span className="font-bold text-white">{t.title}</span>
                <span className="text-sm text-[#a8a8b3]">{t.desc}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <section className="bg-[#1a1a2e] px-6 py-14">
        <div className="mx-auto max-w-[800px]">
          <h2 className="mb-4 text-2xl font-bold text-white">How these calculators work</h2>
          <p className="mb-4 text-[#a8a8b3] leading-relaxed">The Work Hours Calculator turns your years in the workforce into total hours, so you can see how much of your life your career takes up. Enter your start year and a typical weekly schedule, and it does the multiplication.</p>
          <p className="mb-4 text-[#a8a8b3] leading-relaxed">The Meeting Cost Calculator multiplies the number of attendees by their hourly pay and the length of the meeting. A recurring weekly meeting costs more than it looks once you add it up over a year.</p>
          <p className="mb-4 text-[#a8a8b3] leading-relaxed">The Salary Calculator converts between hourly, monthly, and annual pay. It assumes a set number of hours per week and 52 weeks a year, and the results are gross pay, before taxes and deductions.</p>
          <p className="mb-4 text-[#a8a8b3] leading-relaxed">Gross pay is only the start. If you want to know what your time earns after taxes and work costs, the tools below pick up where these leave off.</p>
          <h3 className="mb-2 mt-6 text-lg font-bold text-white">Go further</h3>
          <ul className="list-disc space-y-1 pl-5 text-[#a8a8b3]">
              <li><Link href="/tools/true-hourly-wage" className="text-[#e94560] hover:underline">True Hourly Wage Calculator: your real rate after commute and work costs</Link></li>
              <li><Link href="/finance/take-home-pay" className="text-[#e94560] hover:underline">Take Home Pay Calculator: net pay after federal and state taxes</Link></li>
              <li><Link href="/blog/what-your-paycheck-shows-you" className="text-[#e94560] hover:underline">What Your Paycheck Shows You: every line on a pay stub</Link></li>
              <li><Link href="/blog/how-to-compare-job-offers" className="text-[#e94560] hover:underline">How to Compare Job Offers: look past salary</Link></li>
          </ul>
        </div>
      </section>
    </div>
  )
}

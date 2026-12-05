"use client"
import Link from "next/link"

const tools = [
  { emoji: "🏠", title: "Rent vs Buy", desc: "Which is the smarter financial choice for you?", href: "/real-estate/rent-vs-buy" },
  { emoji: "📈", title: "Home Value Growth", desc: "What is your home worth today?", href: "/real-estate/home-value" },
  { emoji: "💰", title: "Affordability Calculator", desc: "How much home can you afford?", href: "/real-estate/affordability" },
]

export default function RealEstatePage() {
  return (
    <div className="min-h-screen bg-[#1a1a2e]">
      <section className="px-6 py-20 text-center" style={{ background: "linear-gradient(135deg,#1a1a2e 0%,#0f3460 100%)" }}>
        <div className="mx-auto max-w-[700px]">
          <div className="mb-4 text-5xl">🏠</div>
          <h1 className="mb-3 text-4xl font-bold text-white md:text-5xl">Real Estate Calculators</h1>
          <p className="text-lg text-[#a8a8b3]">Make smarter decisions about buying, selling, and renting</p>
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
          <p className="mt-8 text-center text-xs text-[#a8a8b3]">Real estate calculators are for educational purposes only. Consult a licensed real estate agent and mortgage professional.</p>
        </div>
      </section>
      <section className="bg-[#1a1a2e] px-6 py-14">
        <div className="mx-auto max-w-[800px]">
          <h2 className="mb-4 text-2xl font-bold text-white">Choosing the right calculator</h2>
          <p className="mb-4 text-[#a8a8b3] leading-relaxed">Start with the Affordability Calculator if you haven&apos;t picked a price range. It works from your income, debts, and down payment to estimate a comfortable purchase price, so you don&apos;t shop above what your budget supports.</p>
          <p className="mb-4 text-[#a8a8b3] leading-relaxed">Use Rent vs Buy when you&apos;re deciding whether to buy at all. A monthly mortgage payment is only part of owning: property tax, insurance, maintenance, and the money tied up in a down payment all count against the rent you&apos;d otherwise pay.</p>
          <p className="mb-4 text-[#a8a8b3] leading-relaxed">Home Value Growth shows what a home could be worth in the future at different appreciation rates. Treat the output as a scenario, not a forecast. Local prices move differently from national averages.</p>
          <p className="mb-4 text-[#a8a8b3] leading-relaxed">Once you have a price range, the mortgage calculator gives your exact monthly payment, including PMI when the down payment is under 20%.</p>
          <h3 className="mb-2 mt-6 text-lg font-bold text-white">Related guides and tools</h3>
          <ul className="list-disc space-y-1 pl-5 text-[#a8a8b3]">
              <li><Link href="/finance/mortgage-calculator" className="text-[#e94560] hover:underline">Mortgage Calculator: monthly payment, interest, and PMI</Link></li>
              <li><Link href="/blog/how-much-house-can-i-afford" className="text-[#e94560] hover:underline">How Much House Can You Afford? The 28/36 rule explained</Link></li>
              <li><Link href="/blog/renting-vs-buying-2026" className="text-[#e94560] hover:underline">Renting vs Buying in 2026</Link></li>
              <li><Link href="/finance/take-home-pay" className="text-[#e94560] hover:underline">Take Home Pay Calculator: see your budget after taxes</Link></li>
          </ul>
        </div>
      </section>
    </div>
  )
}

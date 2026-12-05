"use client"
import { useState, useMemo, useEffect } from "react"
import ShareButtons from "@/components/ShareButtons"
import SchemaMarkup from "@/components/SchemaMarkup"
import RelatedTools from "@/components/RelatedTools"
import { webApplicationSchema, faqSchema, howToSchema, breadcrumbSchema } from "@/lib/schema"
import Breadcrumb from "@/components/Breadcrumb"

function fmt(n: number) { return n.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }) }

const CITY_INDEX: Record<string, number> = {
  "New York, NY": 187,
  "San Francisco, CA": 194,
  "Los Angeles, CA": 173,
  "Seattle, WA": 158,
  "Boston, MA": 162,
  "Washington DC": 152,
  "Chicago, IL": 107,
  "Austin, TX": 125,
  "Denver, CO": 128,
  "Miami, FL": 123,
  "Atlanta, GA": 107,
  "Dallas, TX": 105,
  "Phoenix, AZ": 103,
  "Portland, OR": 130,
  "Nashville, TN": 113,
  "Charlotte, NC": 97,
  "Columbus, OH": 91,
  "Indianapolis, IN": 88,
  "Kansas City, MO": 87,
  "Oklahoma City, OK": 83,
  "Memphis, TN": 80,
  "Detroit, MI": 84,
  "Pittsburgh, PA": 90,
  "Milwaukee, WI": 92,
  "Minneapolis, MN": 105,
  "St. Louis, MO": 86,
  "Salt Lake City, UT": 108,
  "San Diego, CA": 160,
  "Tampa, FL": 104,
  "Orlando, FL": 101,
}

const CITIES = Object.keys(CITY_INDEX).sort()

const CATEGORY_WEIGHTS: Record<string, number> = {
  Housing: 0.35,
  Groceries: 0.12,
  Transportation: 0.15,
  Healthcare: 0.10,
  Utilities: 0.08,
}

export default function CostOfLivingPage() {
  const [city1, setCity1] = useState("New York, NY")
  const [city2, setCity2] = useState("Austin, TX")
  const [salary, setSalary] = useState("100000")
  useEffect(() => {
    if (typeof window === "undefined") return
    const p = new URLSearchParams(window.location.search)
    if (p.get("city1") && CITY_INDEX[decodeURIComponent(p.get("city1")!)]) setCity1(decodeURIComponent(p.get("city1")!))
    if (p.get("city2") && CITY_INDEX[decodeURIComponent(p.get("city2")!)]) setCity2(decodeURIComponent(p.get("city2")!))
    if (p.get("salary")) setSalary(p.get("salary")!)
  }, [])

  const calc = useMemo(() => {
    const idx1 = CITY_INDEX[city1] || 100
    const idx2 = CITY_INDEX[city2] || 100
    const sal = parseFloat(salary) || 0
    const equivalentSalary = sal * (idx2 / idx1)
    const diff = ((idx2 - idx1) / idx1) * 100
    const pctMore = diff > 0 ? diff.toFixed(1) : Math.abs(diff).toFixed(1)
    const moreOrLess = diff > 0 ? "more expensive" : diff < 0 ? "less expensive" : "same cost"

    const categories = Object.entries(CATEGORY_WEIGHTS).map(([cat, weight]) => {
      const city1Cost = sal * weight
      const city2Cost = sal * weight * (idx2 / idx1)
      const catDiff = ((city2Cost - city1Cost) / city1Cost * 100).toFixed(0)
      return { cat, city1Cost, city2Cost, catDiff: parseFloat(catDiff) }
    })

    const annualSavings = sal - equivalentSalary

    return { equivalentSalary, diff, pctMore, moreOrLess, categories, annualSavings, idx1, idx2 }
  }, [city1, city2, salary])

  const inp = "rounded-lg border border-[#0f3460] bg-[#1a1a2e] px-4 py-3 text-white focus:border-[#e94560] focus:outline-none"
  const sel = inp

  return (
    <div className="min-h-screen bg-[#1a1a2e]">
      <SchemaMarkup schemas={[
        webApplicationSchema(
          "Cost of Living Calculator",
          "Compare the cost of living between cities and see the salary you need to maintain your lifestyle.",
          "https://www.dayblip.com/finance/cost-of-living",
          "FinanceApplication"
        ),
        faqSchema([
          { question: "How do I compare the cost of living between two cities?", answer: "Select your current city and a destination city, then enter your current salary. The calculator uses each city's cost-of-living index (where the national average is 100) to show the equivalent salary you would need to maintain the same lifestyle." },
          { question: "What salary do I need to keep my lifestyle in a new city?", answer: "The calculator multiplies your current salary by the ratio of the destination city's index to your current city's index. If the destination is more expensive, you need a higher salary; if cheaper, you can maintain your lifestyle on less." },
          { question: "Which expense categories does the comparison cover?", answer: "It breaks down the difference across housing, groceries, transportation, healthcare, and utilities, weighted by their typical share of a budget, so you can see where costs rise or fall the most between the two cities." },
          { question: "How accurate are cost-of-living index numbers?", answer: "The indices are approximate and based on city averages. Actual costs vary by neighborhood, lifestyle, and personal choices, so treat the results as a directional estimate rather than an exact figure." },
        ]),
        howToSchema(
          "Cost of Living Calculator — How To Use",
          "Compare living costs between two cities and find the salary you need to keep your lifestyle.",
          [
            "Select your current city.",
            "Select the destination city you want to compare.",
            "Enter your current salary.",
            "Review the equivalent salary needed and the category-by-category breakdown.",
          ]
        ),
        breadcrumbSchema([
          { name: "Home", url: "https://www.dayblip.com" },
          { name: "Finance", url: "https://www.dayblip.com/finance" },
          { name: "Cost of Living Calculator", url: "https://www.dayblip.com/finance/cost-of-living" },
        ]),
      ]} />
      <section className="px-6 py-16 text-center" style={{ background: "linear-gradient(135deg,#1a1a2e 0%,#0f3460 100%)" }}>
        <div className="mx-auto max-w-[700px]">
          <h1 className="mb-3 text-4xl font-bold text-white">Cost of Living Calculator — Compare Cities and States</h1>
          <p className="text-[#a8a8b3]">Compare the cost of living between two US cities</p>
        </div>
      </section>

      <section className="px-6 py-8 bg-[#1a1a2e]">
        <div className="mx-auto max-w-[700px]">
          <div style={{ background: "#1e2d4a", borderLeft: "4px solid #e94560", borderRadius: "8px", padding: "16px 20px" }}>
            <div className="mb-2 text-xs font-semibold uppercase tracking-wider" style={{ color: "#e94560" }}>Quick Answer</div>
            <p className="text-[#e2e8f0]">Cost of living varies dramatically across US cities. San Francisco is 94% more expensive than the national average. New York City is 85% higher. Austin Texas is 1% above average. To maintain the same lifestyle moving from San Francisco to Austin requires approximately 49% less income.</p>
          </div>
          <p className="mt-4 text-sm text-[#a8a8b3] leading-relaxed">Cost of living measures how expensive it is to live in a particular city or region relative to a national baseline. It includes housing, food, transportation, healthcare and taxes. This calculator shows how much income you need in a new city to maintain your current standard of living.</p>
        </div>
      </section>
      <section className="bg-[#16213e] px-6 py-12">
        <div className="mx-auto max-w-[700px] space-y-8">
          <Breadcrumb crumbs={[{ label: "Home", href: "/" }, { label: "Finance", href: "/finance" }, { label: "Cost of Living Calculator" }]} />
          <div className="grid gap-4 md:grid-cols-2">
            <label className="flex flex-col gap-1"><span className="text-sm font-semibold text-white">City 1 (current)</span>
              <select value={city1} onChange={e => setCity1(e.target.value)} className={sel}>
                {CITIES.map(c => <option key={c}>{c}</option>)}
              </select></label>
            <label className="flex flex-col gap-1"><span className="text-sm font-semibold text-white">City 2 (destination)</span>
              <select value={city2} onChange={e => setCity2(e.target.value)} className={sel}>
                {CITIES.map(c => <option key={c}>{c}</option>)}
              </select></label>
            <label className="flex flex-col gap-1 md:col-span-2"><span className="text-sm font-semibold text-white">Current Salary in {city1} ($)</span>
              <input type="number" value={salary} onChange={e => setSalary(e.target.value)} className={inp} /></label>
          </div>

          {/* Main result */}
          <div className="rounded-xl border border-[#F9A825]/30 bg-[#1a1a2e] p-6 text-center">
            <p className="text-[#a8a8b3] mb-1">To maintain your lifestyle in {city2} you need</p>
            <div className="text-5xl font-black text-[#F9A825]">{fmt(calc.equivalentSalary)}</div>
            <div className={`mt-2 font-semibold ${calc.diff > 0 ? "text-[#e94560]" : calc.diff < 0 ? "text-green-400" : "text-white"}`}>
              {city2} is {calc.pctMore}% {calc.moreOrLess} than {city1}
            </div>
            {calc.annualSavings !== 0 && (
              <div className={`mt-1 text-sm ${calc.annualSavings > 0 ? "text-green-400" : "text-[#e94560]"}`}>
                {calc.annualSavings > 0 ? `Save ${fmt(calc.annualSavings)}/year` : `Costs ${fmt(Math.abs(calc.annualSavings))}/year more`}
              </div>
            )}
          </div>

          {/* Category comparison */}
          <div className="rounded-xl border border-[#0f3460] bg-[#1a1a2e] p-5">
            <h2 className="mb-3 font-bold text-white">📊 Category Breakdown</h2>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead><tr className="border-b border-[#0f3460]">
                  <th className="py-2 text-left text-[#a8a8b3]">Category</th>
                  <th className="py-2 text-right text-[#a8a8b3]">{city1.split(",")[0]}</th>
                  <th className="py-2 text-right text-[#a8a8b3]">{city2.split(",")[0]}</th>
                  <th className="py-2 text-right text-[#a8a8b3]">Difference</th>
                </tr></thead>
                <tbody>
                  <tr className="border-b border-[#0f3460]/50 font-semibold">
                    <td className="py-2 text-white">Overall CoL Index</td>
                    <td className="py-2 text-right text-white">{calc.idx1}</td>
                    <td className="py-2 text-right text-white">{calc.idx2}</td>
                    <td className={`py-2 text-right font-bold ${calc.diff > 0 ? "text-[#e94560]" : "text-green-400"}`}>
                      {calc.diff > 0 ? "+" : ""}{calc.diff.toFixed(1)}%
                    </td>
                  </tr>
                  {calc.categories.map(r => (
                    <tr key={r.cat} className="border-b border-[#0f3460]/50">
                      <td className="py-2 text-[#a8a8b3]">{r.cat}</td>
                      <td className="py-2 text-right text-[#a8a8b3]">{fmt(r.city1Cost)}</td>
                      <td className="py-2 text-right text-white">{fmt(r.city2Cost)}</td>
                      <td className={`py-2 text-right ${r.catDiff > 0 ? "text-[#e94560]" : "text-green-400"}`}>
                        {r.catDiff > 0 ? "+" : ""}{r.catDiff}%
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-xs text-[#a8a8b3] mt-2">Estimates based on proportional CoL index (national avg = 100). Actual category costs vary.</p>
          </div>

          <ShareButtons
            text={`${city2} is ${calc.pctMore}% ${calc.moreOrLess} than ${city1}. Equivalent salary: ${fmt(calc.equivalentSalary)}.`}
            url={`https://www.dayblip.com/finance/cost-of-living?city1=${encodeURIComponent(city1)}&city2=${encodeURIComponent(city2)}&salary=${salary}`}
            title="Cost of Living Comparison"
          />
          <p className="text-xs text-[#a8a8b3]">Cost of living index data is approximate. Actual costs vary significantly by neighborhood, lifestyle and personal choices. For educational purposes only.</p>
          <RelatedTools tools={[
            { emoji: "📖", title: "Does Moving States Save You Tax?", desc: "State income tax compared on real salaries", href: "/blog/moving-states-tax-savings" },
            { emoji: "🧬", title: "Generation Salary Comparison", desc: "Are you doing better than your parents?", href: "/tools/generation-compare" },
            { emoji: "🗺️", title: "State Tax Migration", desc: "How much moving states saves in taxes", href: "/tools/tax-migration" },
            { emoji: "💰", title: "Take Home Pay Calculator", desc: "Your actual paycheck after taxes", href: "/finance/take-home-pay" },
            { emoji: "🏠", title: "Rent vs Buy Calculator", desc: "Is it cheaper to rent or buy?", href: "/real-estate/rent-vs-buy" },
          ]} />
        </div>
      </section>
    </div>
  )
}

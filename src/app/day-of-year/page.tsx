import type { Metadata } from "next";
import Link from "next/link";
import DayOfYearTool from "./DayOfYearTool";

export const metadata: Metadata = {
  title: "What Day of the Year Is It?",
  description: "Find out what day of the year it is today, with a year progress bar and the number of days left in the year. Free — no signup required.",
  keywords: ["what day of the year is it", "day of the year", "day number today", "how many days left in the year"],
  alternates: { canonical: "https://www.dayblip.com/day-of-year" },
};

export default function DayOfYearPage() {
  return (
    <>
      <DayOfYearTool />
      <section className="bg-[#1a1a2e] px-6 py-14">
        <div className="mx-auto max-w-[800px]">
          <h2 className="mb-4 text-2xl font-bold text-white">How the day of the year is counted</h2>
          <p className="mb-4 text-[#a8a8b3] leading-relaxed">January 1 is day 1 and December 31 is day 365, or day 366 in a leap year. The day number is also called the ordinal date, and it shows up in logistics, manufacturing, and programming, where a single number is easier to sort and compare than a month and day.</p>
          <p className="mb-4 text-[#a8a8b3] leading-relaxed">A year is a leap year when it divides evenly by 4, except century years, which must divide evenly by 400. So 2000 was a leap year and 1900 was not. In a leap year, every date after February 28 is one day number higher than in a common year.</p>
          <h3 className="mb-2 mt-6 text-lg font-bold text-white">Related tools</h3>
          <ul className="list-disc space-y-1 pl-5 text-[#a8a8b3]">
            <li><Link href="/week-number" className="text-[#e94560] hover:underline">What week number is it?</Link></li>
            <li><Link href="/days-between" className="text-[#e94560] hover:underline">Days between two dates</Link></li>
            <li><Link href="/working-days" className="text-[#e94560] hover:underline">Working days in a year</Link></li>
            <li><Link href="/date-calculator" className="text-[#e94560] hover:underline">Date calculator</Link></li>
          </ul>
        </div>
      </section>
    </>
  );
}

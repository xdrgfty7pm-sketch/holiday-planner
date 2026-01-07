import HolidayCard from "@/components/HolidayCard";
import { holidays } from "@/data/holidays";

export default function Home() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <header className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">
          Where shall we go? <span className="text-gradient">🌴</span>
        </h1>
        <p className="text-silver text-lg max-w-2xl mx-auto">
          Two amazing options for our Feb/Mar 2025 getaway. Click on each destination
          to see flight times, prices, and everything you need to know!
        </p>
        <div className="mt-6 inline-flex items-center gap-2 bg-card rounded-full px-4 py-2 text-sm">
          <span className="text-silver">Budget:</span>
          <span className="text-pink font-medium">£50/person/night</span>
          <span className="text-silver-dark">•</span>
          <span className="text-silver">Flights from Bristol & Manchester</span>
        </div>
      </header>

      <div className="grid md:grid-cols-2 gap-6">
        {holidays.map((holiday) => (
          <HolidayCard key={holiday.id} holiday={holiday} />
        ))}
      </div>

      <footer className="mt-16 text-center text-silver-dark text-sm">
        <p>Prices checked January 2025 • Subject to availability</p>
      </footer>
    </div>
  );
}

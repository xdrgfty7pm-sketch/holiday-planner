import FlightSelector from "@/components/FlightSelector";
import { getHolidayById } from "@/data/holidays";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

export default function AlicantePage() {
  const holiday = getHolidayById("alicante");

  if (!holiday) {
    notFound();
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <Link
        href="/"
        className="inline-flex items-center gap-2 text-silver hover:text-pink transition-colors mb-6"
      >
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
        Back to all options
      </Link>

      <div className="relative h-64 md:h-80 rounded-2xl overflow-hidden mb-8">
        <Image
          src={holiday.imageUrl}
          alt={holiday.destination}
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
        <div className="absolute bottom-6 left-6">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-2">
            {holiday.destination}
          </h1>
          <p className="text-silver-light text-lg">{holiday.country}</p>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-card rounded-xl border border-silver-dark/20 p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="bg-pink/20 text-pink rounded-lg px-3 py-1 text-sm font-medium">
                {holiday.dates}
              </div>
              <span className="text-silver">{holiday.nights} nights</span>
            </div>

            <h2 className="text-xl font-semibold mb-3">About {holiday.destination}</h2>
            <p className="text-silver leading-relaxed">{holiday.description}</p>
          </div>

          <div className="bg-card rounded-xl border border-silver-dark/20 p-6">
            <h2 className="text-xl font-semibold mb-4">Things to do</h2>
            <ul className="space-y-3">
              {holiday.highlights.map((highlight, idx) => (
                <li key={idx} className="flex items-start gap-3">
                  <span className="text-pink mt-0.5">✓</span>
                  <span className="text-silver">{highlight}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <FlightSelector
              flightOption={holiday.flights.bristol}
              nights={holiday.nights}
              accommodationPerNight={holiday.accommodationPerNight}
            />
            <FlightSelector
              flightOption={holiday.flights.manchester}
              nights={holiday.nights}
              accommodationPerNight={holiday.accommodationPerNight}
            />
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-card rounded-xl border border-silver-dark/20 p-6 sticky top-24">
            <h3 className="text-lg font-semibold mb-4">Quick Summary</h3>

            <div className="space-y-4">
              <div className="flex justify-between items-center pb-3 border-b border-silver-dark/20">
                <span className="text-silver">Dates</span>
                <span className="text-white font-medium">{holiday.dates}</span>
              </div>

              <div className="flex justify-between items-center pb-3 border-b border-silver-dark/20">
                <span className="text-silver">Duration</span>
                <span className="text-white font-medium">{holiday.nights} nights</span>
              </div>

              <div className="flex justify-between items-center pb-3 border-b border-silver-dark/20">
                <span className="text-silver">Hotel budget</span>
                <span className="text-white font-medium">£{holiday.accommodationPerNight}/night</span>
              </div>

              <div className="pb-3 border-b border-silver-dark/20">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-silver">Weather</span>
                  <span className="text-white font-medium">
                    {holiday.weather.tempHigh > 15 ? "☀️" : "🌤️"} {holiday.weather.tempLow}° - {holiday.weather.tempHigh}°C
                  </span>
                </div>
                <p className="text-xs text-silver-dark">{holiday.weather.description}</p>
              </div>

              <div className="pt-2">
                <p className="text-sm text-silver mb-3">Total per person (cheapest):</p>
                <div className="space-y-2">
                  <div className="flex justify-between items-center bg-background/50 rounded-lg p-3">
                    <span className="text-silver">From Bristol</span>
                    <span className="text-pink font-bold text-lg">
                      £{(holiday.flights.bristol.totalMin + holiday.accommodationPerNight * holiday.nights).toFixed(0)}
                    </span>
                  </div>
                  <div className="flex justify-between items-center bg-background/50 rounded-lg p-3">
                    <span className="text-silver">From Manchester</span>
                    <span className="text-pink font-bold text-lg">
                      £{(holiday.flights.manchester.totalMin + holiday.accommodationPerNight * holiday.nights).toFixed(0)}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

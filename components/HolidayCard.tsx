import { Holiday, calculateTotalBudget } from "@/data/holidays";
import Image from "next/image";
import Link from "next/link";

interface HolidayCardProps {
  holiday: Holiday;
}

export default function HolidayCard({ holiday }: HolidayCardProps) {
  const bristolTotal = calculateTotalBudget(holiday, "bristol");
  const manchesterTotal = calculateTotalBudget(holiday, "manchester");
  const cheapestTotal = Math.min(bristolTotal, manchesterTotal);

  return (
    <Link href={`/${holiday.id}`} className="block group">
      <div className="bg-card rounded-2xl overflow-hidden border border-silver-dark/20 transition-all duration-300 hover:border-pink/50 hover:shadow-lg hover:shadow-pink/10">
        <div className="relative h-48 overflow-hidden">
          <Image
            src={holiday.imageUrl}
            alt={holiday.destination}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-card to-transparent" />
          <div className="absolute bottom-4 left-4">
            <h2 className="text-2xl font-bold text-white">
              {holiday.destination}
            </h2>
            <p className="text-silver-light text-sm">{holiday.country}</p>
          </div>
        </div>

        <div className="p-5">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2 text-pink">
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                />
              </svg>
              <span className="text-sm font-medium">{holiday.dates}</span>
              <span className="text-silver-dark">•</span>
              <span className="text-sm text-silver">{holiday.nights} nights</span>
            </div>
            <div className="flex items-center gap-1 bg-background/50 rounded-full px-3 py-1">
              <span className="text-sm">{holiday.weather.tempHigh > 15 ? "☀️" : "❄️"}</span>
              <span className="text-sm text-white font-medium">
                {holiday.weather.tempLow}°- {holiday.weather.tempHigh}°C
              </span>
            </div>
          </div>

          <p className="text-silver text-sm mb-4 line-clamp-2">
            {holiday.description}
          </p>

          <div className="flex justify-between items-end">
            <div>
              <p className="text-xs text-silver-dark mb-1">From</p>
              <p className="text-2xl font-bold text-white">
                £{cheapestTotal.toFixed(0)}
                <span className="text-sm text-silver font-normal">/person</span>
              </p>
            </div>
            <div className="text-right">
              <p className="text-xs text-silver-dark">Flights + {holiday.nights} nights</p>
              <p className="text-xs text-silver">
                Bristol: £{bristolTotal.toFixed(0)} • Manchester: £{manchesterTotal.toFixed(0)}
              </p>
            </div>
          </div>

          <div className="mt-4 pt-4 border-t border-silver-dark/20">
            <span className="text-pink text-sm font-medium group-hover:underline">
              View details →
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}

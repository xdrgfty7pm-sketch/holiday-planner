import { FlightOption } from "@/data/holidays";

interface FlightTableProps {
  flightOption: FlightOption;
  nights: number;
  accommodationPerNight: number;
}

export default function FlightTable({
  flightOption,
  nights,
  accommodationPerNight,
}: FlightTableProps) {
  const accommodationTotal = accommodationPerNight * nights;
  const totalBudget = flightOption.totalMin + accommodationTotal;

  return (
    <div className="bg-card rounded-xl border border-silver-dark/20 overflow-hidden">
      <div className="bg-card-hover px-4 py-3 border-b border-silver-dark/20">
        <h3 className="font-semibold text-lg flex items-center gap-2">
          <span className="text-pink">✈</span>
          From {flightOption.city}
        </h3>
      </div>

      <div className="p-4">
        <div className="mb-4">
          <h4 className="text-sm font-medium text-silver mb-2">Outbound Flights</h4>
          <div className="space-y-2">
            {flightOption.outbound.map((flight, idx) => (
              <div
                key={idx}
                className="flex items-center justify-between bg-background/50 rounded-lg p-3"
              >
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <p className="text-sm font-medium text-white">{flight.route}</p>
                    {flight.date && (
                      <span className="text-xs bg-pink/20 text-pink px-2 py-0.5 rounded">
                        {flight.date}
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-silver">
                    {flight.airline} • {flight.departureTime} → {flight.arrivalTime}
                  </p>
                </div>
                <p className="text-pink font-semibold">£{flight.price.toFixed(2)}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mb-4">
          <h4 className="text-sm font-medium text-silver mb-2">Return Flights</h4>
          <div className="space-y-2">
            {flightOption.inbound.map((flight, idx) => (
              <div
                key={idx}
                className="flex items-center justify-between bg-background/50 rounded-lg p-3"
              >
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <p className="text-sm font-medium text-white">{flight.route}</p>
                    {flight.date && (
                      <span className="text-xs bg-pink/20 text-pink px-2 py-0.5 rounded">
                        {flight.date}
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-silver">
                    {flight.airline} • {flight.departureTime} → {flight.arrivalTime}
                  </p>
                </div>
                <p className="text-pink font-semibold">£{flight.price.toFixed(2)}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="border-t border-silver-dark/20 pt-4 mt-4">
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-silver">Flights (cheapest combo)</span>
              <span className="text-white">£{flightOption.totalMin.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-silver">
                Accommodation ({nights} nights × £{accommodationPerNight})
              </span>
              <span className="text-white">£{accommodationTotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-lg font-bold pt-2 border-t border-silver-dark/20">
              <span className="text-white">Total per person</span>
              <span className="text-pink">£{totalBudget.toFixed(2)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

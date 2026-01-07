"use client";

import { useState } from "react";
import { FlightOption, Flight } from "@/data/holidays";

interface FlightSelectorProps {
  flightOption: FlightOption;
  nights: number;
  accommodationPerNight: number;
}

export default function FlightSelector({
  flightOption,
  nights,
  accommodationPerNight,
}: FlightSelectorProps) {
  const [selectedOutbound, setSelectedOutbound] = useState<number>(0);
  const [selectedInbound, setSelectedInbound] = useState<number>(0);

  const outboundFlight = flightOption.outbound[selectedOutbound];
  const inboundFlight = flightOption.inbound[selectedInbound];

  const flightTotal = outboundFlight.price + inboundFlight.price;
  const accommodationTotal = accommodationPerNight * nights;
  const totalBudget = flightTotal + accommodationTotal;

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
          <h4 className="text-sm font-medium text-silver mb-2">
            {flightOption.outbound.length > 1 ? "Select Outbound Flight" : "Outbound Flight"}
          </h4>
          <div className="space-y-2">
            {flightOption.outbound.length === 1 ? (
              <div className="w-full flex items-center justify-between rounded-lg p-3 bg-background/50 border-2 border-silver-dark/20">
                <div className="flex-1 text-left">
                  <div className="flex items-center gap-2">
                    <p className="text-sm font-medium text-white">{outboundFlight.route}</p>
                    {outboundFlight.date && (
                      <span className="text-xs bg-pink/20 text-pink px-2 py-0.5 rounded">
                        {outboundFlight.date}
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-silver">
                    {outboundFlight.airline} • {outboundFlight.departureTime} → {outboundFlight.arrivalTime}
                  </p>
                </div>
                <p className="font-semibold text-pink">£{outboundFlight.price.toFixed(2)}</p>
              </div>
            ) : (
              flightOption.outbound.map((flight, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedOutbound(idx)}
                  className={`w-full flex items-center justify-between rounded-lg p-3 transition-all ${
                    selectedOutbound === idx
                      ? "bg-pink/20 border-2 border-pink"
                      : "bg-background/50 border-2 border-transparent hover:border-silver-dark/50"
                  }`}
                >
                  <div className="flex-1 text-left">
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
                  <div className="flex items-center gap-2">
                    <p className={`font-semibold ${selectedOutbound === idx ? "text-pink" : "text-silver"}`}>
                      £{flight.price.toFixed(2)}
                    </p>
                    <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                      selectedOutbound === idx ? "border-pink bg-pink" : "border-silver-dark"
                    }`}>
                      {selectedOutbound === idx && (
                        <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                      )}
                    </div>
                  </div>
                </button>
              ))
            )}
          </div>
        </div>

        <div className="mb-4">
          <h4 className="text-sm font-medium text-silver mb-2">
            {flightOption.inbound.length > 1 ? "Select Return Flight" : "Return Flight"}
          </h4>
          <div className="space-y-2">
            {flightOption.inbound.length === 1 ? (
              <div className="w-full flex items-center justify-between rounded-lg p-3 bg-background/50 border-2 border-silver-dark/20">
                <div className="flex-1 text-left">
                  <div className="flex items-center gap-2">
                    <p className="text-sm font-medium text-white">{inboundFlight.route}</p>
                    {inboundFlight.date && (
                      <span className="text-xs bg-pink/20 text-pink px-2 py-0.5 rounded">
                        {inboundFlight.date}
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-silver">
                    {inboundFlight.airline} • {inboundFlight.departureTime} → {inboundFlight.arrivalTime}
                  </p>
                </div>
                <p className="font-semibold text-pink">£{inboundFlight.price.toFixed(2)}</p>
              </div>
            ) : (
              flightOption.inbound.map((flight, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedInbound(idx)}
                  className={`w-full flex items-center justify-between rounded-lg p-3 transition-all ${
                    selectedInbound === idx
                      ? "bg-pink/20 border-2 border-pink"
                      : "bg-background/50 border-2 border-transparent hover:border-silver-dark/50"
                  }`}
                >
                  <div className="flex-1 text-left">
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
                  <div className="flex items-center gap-2">
                    <p className={`font-semibold ${selectedInbound === idx ? "text-pink" : "text-silver"}`}>
                      £{flight.price.toFixed(2)}
                    </p>
                    <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                      selectedInbound === idx ? "border-pink bg-pink" : "border-silver-dark"
                    }`}>
                      {selectedInbound === idx && (
                        <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                      )}
                    </div>
                  </div>
                </button>
              ))
            )}
          </div>
        </div>

        <div className="border-t border-silver-dark/20 pt-4 mt-4">
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-silver">Outbound flight</span>
              <span className="text-white">£{outboundFlight.price.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-silver">Return flight</span>
              <span className="text-white">£{inboundFlight.price.toFixed(2)}</span>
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

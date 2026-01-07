export interface Flight {
  route: string;
  airline: string;
  departureTime: string;
  arrivalTime: string;
  price: number;
  date?: string;
}

export interface FlightOption {
  city: string;
  outbound: Flight[];
  inbound: Flight[];
  totalMin: number;
}

export interface Weather {
  tempLow: number;
  tempHigh: number;
  description: string;
}

export interface Holiday {
  id: string;
  destination: string;
  country: string;
  dates: string;
  startDate: string;
  endDate: string;
  nights: number;
  description: string;
  highlights: string[];
  imageUrl: string;
  weather: Weather;
  flights: {
    bristol: FlightOption;
    manchester: FlightOption;
  };
  accommodationPerNight: number;
}

export const holidays: Holiday[] = [
  {
    id: "prague",
    destination: "Prague",
    country: "Czech Republic",
    dates: "28th Feb - 3rd Mar",
    startDate: "2025-02-28",
    endDate: "2025-03-03",
    nights: 3,
    description:
      "Prague, the 'City of a Hundred Spires', is a stunning European capital known for its fairy-tale architecture, vibrant nightlife, and incredible value for money. Wander through the historic Old Town, cross the iconic Charles Bridge, and explore Prague Castle. The city is famous for its cheap beer, delicious Czech cuisine, and rich cultural heritage.",
    highlights: [
      "Charles Bridge & Old Town Square",
      "Prague Castle & St. Vitus Cathedral",
      "Affordable beer & traditional Czech food",
      "Vibrant nightlife & bars",
      "Beautiful architecture & history",
    ],
    imageUrl:
      "https://images.unsplash.com/photo-1541849546-216549ae216d?w=1200&q=80",
    weather: {
      tempLow: 0,
      tempHigh: 7,
      description: "Cold with possible snow. Wrap up warm!",
    },
    flights: {
      bristol: {
        city: "Bristol",
        outbound: [
          {
            route: "Bristol → Prague",
            airline: "Ryanair",
            departureTime: "17:15",
            arrivalTime: "20:20",
            price: 22.46,
          },
        ],
        inbound: [
          {
            route: "Prague → Bristol",
            airline: "EasyJet",
            departureTime: "16:00",
            arrivalTime: "17:15",
            price: 30.99,
          },
        ],
        totalMin: 53.45,
      },
      manchester: {
        city: "Manchester",
        outbound: [
          {
            route: "Manchester → Prague",
            airline: "Ryanair",
            departureTime: "12:15",
            arrivalTime: "15:20",
            price: 24.13,
          },
          {
            route: "Manchester → Prague",
            airline: "EasyJet",
            departureTime: "17:50",
            arrivalTime: "20:55",
            price: 27.99,
          },
        ],
        inbound: [
          {
            route: "Prague → Manchester",
            airline: "Ryanair",
            departureTime: "11:35",
            arrivalTime: "12:40",
            price: 24.87,
          },
        ],
        totalMin: 49.0,
      },
    },
    accommodationPerNight: 50,
  },
  {
    id: "tenerife",
    destination: "Tenerife",
    country: "Spain (Canary Islands)",
    dates: "26th Feb - 1st Mar",
    startDate: "2025-02-26",
    endDate: "2025-03-01",
    nights: 3,
    description:
      "Tenerife is the largest of the Canary Islands, offering year-round sunshine, stunning beaches, and dramatic volcanic landscapes. Home to Mount Teide, Spain's highest peak, the island combines natural beauty with lively resorts. Perfect for those seeking winter sun, water sports, and relaxation.",
    highlights: [
      "Mount Teide National Park",
      "Beautiful beaches & year-round sunshine",
      "Water sports & boat trips",
      "Vibrant nightlife in Playa de las Américas",
      "Whale & dolphin watching",
    ],
    imageUrl:
      "https://images.unsplash.com/photo-1540202404-d0c7fe46a087?w=1200&q=80",
    weather: {
      tempLow: 17,
      tempHigh: 22,
      description: "Warm and sunny. Perfect beach weather!",
    },
    flights: {
      bristol: {
        city: "Bristol",
        outbound: [
          {
            route: "Bristol → Tenerife South",
            airline: "Ryanair",
            departureTime: "06:40",
            arrivalTime: "10:55",
            price: 24.99,
          },
        ],
        inbound: [
          {
            route: "Tenerife South → Bristol",
            airline: "Ryanair",
            departureTime: "17:30",
            arrivalTime: "21:45",
            price: 36.99,
          },
        ],
        totalMin: 61.98,
      },
      manchester: {
        city: "Manchester",
        outbound: [
          {
            route: "Manchester → Tenerife South",
            airline: "Ryanair",
            departureTime: "06:05",
            arrivalTime: "10:40",
            price: 34.99,
          },
        ],
        inbound: [
          {
            route: "Tenerife South → Manchester",
            airline: "Ryanair",
            departureTime: "08:55",
            arrivalTime: "13:30",
            price: 54.29,
          },
        ],
        totalMin: 89.28,
      },
    },
    accommodationPerNight: 50,
  },
  {
    id: "alicante",
    destination: "Alicante",
    country: "Spain",
    dates: "26th Feb - 2nd Mar",
    startDate: "2025-02-26",
    endDate: "2025-03-02",
    nights: 3,
    description:
      "Alicante is a vibrant port city on Spain's southeastern Costa Blanca. Known for its beautiful beaches, historic old town, and the stunning Santa Bárbara Castle perched on Mount Benacantil. The city offers a perfect mix of Spanish culture, delicious tapas, and Mediterranean sunshine.",
    highlights: [
      "Santa Bárbara Castle & panoramic views",
      "Postiguet Beach & coastal walks",
      "Tapas & Spanish cuisine",
      "El Barrio - historic old town",
      "Day trips to Benidorm & Elche",
    ],
    imageUrl:
      "https://images.unsplash.com/photo-1530841377377-3ff06c0ca713?w=1200&q=80",
    weather: {
      tempLow: 10,
      tempHigh: 17,
      description: "Mild and pleasant. Light jacket recommended.",
    },
    flights: {
      bristol: {
        city: "Bristol",
        outbound: [
          {
            route: "Bristol → Alicante",
            airline: "Ryanair",
            departureTime: "10:30",
            arrivalTime: "14:10",
            price: 33.99,
            date: "26th Feb",
          },
          {
            route: "Bristol → Alicante",
            airline: "Ryanair",
            departureTime: "06:00",
            arrivalTime: "09:40",
            price: 42.99,
            date: "27th Feb",
          },
        ],
        inbound: [
          {
            route: "Alicante → Bristol",
            airline: "EasyJet",
            departureTime: "17:25",
            arrivalTime: "19:05",
            price: 33.99,
            date: "1st Mar",
          },
          {
            route: "Alicante → Bristol",
            airline: "EasyJet",
            departureTime: "21:40",
            arrivalTime: "23:05",
            price: 24.99,
            date: "2nd Mar",
          },
        ],
        totalMin: 67.98,
      },
      manchester: {
        city: "Manchester",
        outbound: [
          {
            route: "Manchester → Alicante",
            airline: "EasyJet",
            departureTime: "06:30",
            arrivalTime: "10:20",
            price: 37.74,
            date: "26th Feb",
          },
          {
            route: "Manchester → Alicante",
            airline: "EasyJet",
            departureTime: "06:30",
            arrivalTime: "10:20",
            price: 40.49,
            date: "27th Feb",
          },
          {
            route: "Manchester → Alicante",
            airline: "Ryanair",
            departureTime: "08:15",
            arrivalTime: "12:10",
            price: 57.99,
            date: "27th Feb",
          },
        ],
        inbound: [
          {
            route: "Alicante → Manchester",
            airline: "EasyJet",
            departureTime: "20:40",
            arrivalTime: "22:35",
            price: 50.74,
            date: "1st Mar",
          },
          {
            route: "Alicante → Manchester",
            airline: "EasyJet",
            departureTime: "20:40",
            arrivalTime: "22:35",
            price: 34.74,
            date: "2nd Mar",
          },
        ],
        totalMin: 75.23,
      },
    },
    accommodationPerNight: 50,
  },
];

export function getHolidayById(id: string): Holiday | undefined {
  return holidays.find((h) => h.id === id);
}

export function calculateTotalBudget(
  holiday: Holiday,
  departureCity: "bristol" | "manchester"
): number {
  const flights = holiday.flights[departureCity];
  const accommodation = holiday.accommodationPerNight * holiday.nights;
  return flights.totalMin + accommodation;
}

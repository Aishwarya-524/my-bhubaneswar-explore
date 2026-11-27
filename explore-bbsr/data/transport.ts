
export type TransportCategory =
  | "bus"
  | "railway"
  | "airport"
  | "local";

export interface TransportLink {
  label: string;
  url: string;
  description: string;
}

export interface TransportOption {
  id: number;
  name: string;
  slug: string;
  category: TransportCategory;
  description: string;
  shortDescription: string;
  location: string;
  image: string;
  highlights: string[];
  featured: boolean;
  usefulLinks: TransportLink[];
}

export const transportOptions: TransportOption[] = [
  {
    id: 1,
    name: "Ama Bus",
    slug: "ama-bus",
    category: "bus",
    description:
      "Ama Bus is part of the public bus transport network serving Bhubaneswar and the wider Capital Region. It provides a public transport option for travelling around the city. Check official transport sources for current routes, service timings and fares before your journey.",
    shortDescription:
      "Explore public bus transportation across Bhubaneswar and the Capital Region.",
    location: "Bhubaneswar, Odisha",
    image:
      "https://images.unsplash.com/photo-1570125909232-eb263c188f7e",
    highlights: [
      "Public bus transportation",
      "A transport option for city travel",
      "Check official sources for current routes",
      "Verify service timings and fares before travelling",
    ],
    featured: true,
    usefulLinks: [
      {
        label: "CRUT Official Website",
        url: "https://capitalregiontransport.in/",
        description:
          "Visit Capital Region Urban Transport for official public transport information.",
      },
    ],
  },
  {
    id: 2,
    name: "Bhubaneswar Railway Station",
    slug: "bhubaneswar-railway-station",
    category: "railway",
    description:
      "Bhubaneswar Railway Station is an important railway connection for passengers travelling to and from the city. Use official railway services to check train schedules, platform information, ticket availability and live running status.",
    shortDescription:
      "Find official railway information for journeys to and from Bhubaneswar.",
    location: "Bhubaneswar, Odisha",
    image:
      "https://images.unsplash.com/photo-1474487548417-781cb71495f3",
    highlights: [
      "Railway connectivity for city visitors",
      "Train arrival and departure information",
      "Ticket booking through official railway services",
      "Check live train status before travelling",
    ],
    featured: true,
    usefulLinks: [
      {
        label: "Indian Railways",
        url: "https://indianrailways.gov.in/",
        description:
          "Visit the official Indian Railways website for railway information.",
      },
      {
        label: "IRCTC",
        url: "https://www.irctc.co.in/",
        description:
          "Check train availability and access railway ticket booking.",
      },
      {
        label: "NTES",
        url: "https://enquiry.indianrail.gov.in/",
        description:
          "Check train running status and railway enquiries.",
      },
    ],
  },
  {
    id: 3,
    name: "Biju Patnaik International Airport",
    slug: "biju-patnaik-international-airport",
    category: "airport",
    description:
      "Biju Patnaik International Airport serves passengers travelling to and from Bhubaneswar by air. Check the relevant airline and official airport information for flight schedules, terminal details, check-in guidance and travel requirements.",
    shortDescription:
      "Explore airport information for air travel to and from Bhubaneswar.",
    location: "Bhubaneswar, Odisha",
    image:
      "https://images.unsplash.com/photo-1436491865332-7a61a109cc05",
    highlights: [
      "Air travel connectivity",
      "Domestic and international flight information",
      "Airline check-in and boarding information",
      "Verify flight status before departure",
    ],
    featured: true,
    usefulLinks: [
      {
        label: "Airports Authority of India",
        url: "https://www.aai.aero/",
        description:
          "Visit the official Airports Authority of India website.",
      },
      {
        label: "Bhubaneswar Flight Information",
        url: "https://www.aai.aero/en/airports/flight-information/bhubaneswar",
        description:
          "Look for airport flight information and updates for Bhubaneswar.",
      },
    ],
  },
  {
    id: 4,
    name: "Auto-Rickshaws",
    slug: "auto-rickshaws",
    category: "local",
    description:
      "Auto-rickshaws are a familiar local transport option in Bhubaneswar. They can be useful for point-to-point journeys and shorter trips. Confirm the fare with the driver or check applicable official fare information before starting your journey.",
    shortDescription:
      "Learn about auto-rickshaws as an option for local city travel.",
    location: "Across Bhubaneswar",
    image:
      "https://images.unsplash.com/photo-1587474260584-136574528ed5",
    highlights: [
      "Point-to-point local transportation",
      "Useful for shorter journeys",
      "Confirm the fare before travelling",
      "Availability may vary by location",
    ],
    featured: false,
    usefulLinks: [],
  },
  {
    id: 5,
    name: "Taxi and Cab Services",
    slug: "taxi-and-cab-services",
    category: "local",
    description:
      "Taxi and app-based cab services are another option for travelling around Bhubaneswar. Passengers can compare available services and fare estimates before booking. Prices, waiting times and vehicle availability depend on the journey and service provider.",
    shortDescription:
      "Explore taxi and app-based cab options for local journeys.",
    location: "Bhubaneswar, Odisha",
    image:
      "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2",
    highlights: [
      "Point-to-point transportation",
      "App-based booking options",
      "Check fare estimates before booking",
      "Availability depends on location and time",
    ],
    featured: false,
    usefulLinks: [],
  },
];

export const transportCategoryLabels: Record<
  TransportCategory,
  string
> = {
  bus: "Bus",
  railway: "Railway",
  airport: "Airport",
  local: "Local Transport",
};

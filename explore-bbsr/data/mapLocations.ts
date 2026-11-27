
export interface MapLocation {
  id: number;
  name: string;
  slug: string;
  category: "temples" | "heritage" | "nature" | "shopping";
  description: string;
  latitude: number;
  longitude: number;
  href: string;
}

export const mapLocations: MapLocation[] = [
  {
    id: 1,
    name: "Lingaraj Temple",
    slug: "lingaraj-temple",
    category: "temples",
    description:
      "One of Bhubaneswar's prominent historic temples and an important example of traditional Kalinga temple architecture.",
    latitude: 20.2382,
    longitude: 85.8330,
    href: "/places/lingaraj-temple",
  },
  {
    id: 2,
    name: "Rajarani Temple",
    slug: "rajarani-temple",
    category: "temples",
    description:
      "A historic temple in Bhubaneswar admired for its distinctive architecture and detailed stone carvings.",
    latitude: 20.2460,
    longitude: 85.8338,
    href: "/places/rajarani-temple",
  },
  {
    id: 3,
    name: "Mukteswar Temple",
    slug: "mukteswar-temple",
    category: "temples",
    description:
      "A celebrated historic temple known for its ornate stone carvings and distinctive architectural features.",
    latitude: 20.2405,
    longitude: 85.8335,
    href: "/places/mukteswar-temple",
  },
  {
    id: 4,
    name: "Dhauli Shanti Stupa",
    slug: "dhauli-shanti-stupa",
    category: "heritage",
    description:
      "A prominent Buddhist peace monument at Dhauli, associated with the historical and cultural heritage of the region.",
    latitude: 20.1920,
    longitude: 85.8390,
    href: "/places/dhauli-shanti-stupa",
  },
  {
    id: 5,
    name: "Udayagiri Caves",
    slug: "udayagiri-caves",
    category: "heritage",
    description:
      "An important group of ancient rock-cut caves associated with the history of ancient Kalinga and Jain heritage.",
    latitude: 20.2608,
    longitude: 85.7868,
    href: "/places/udayagiri-caves",
  },
  {
    id: 6,
    name: "Khandagiri Caves",
    slug: "khandagiri-caves",
    category: "heritage",
    description:
      "A group of historic rock-cut caves located on Khandagiri Hill, known for their archaeological and historical significance.",
    latitude: 20.2575,
    longitude: 85.7845,
    href: "/places/khandagiri-caves",
  },
  {
    id: 7,
    name: "Ekamra Kanan",
    slug: "ekamra-kanan",
    category: "nature",
    description:
      "A botanical garden and green recreational space in Bhubaneswar for enjoying nature and outdoor surroundings.",
    latitude: 20.3025,
    longitude: 85.8115,
    href: "/places/ekamra-kanan",
  },
  {
    id: 8,
    name: "Nandankanan Zoological Park",
    slug: "nandankanan-zoological-park",
    category: "nature",
    description:
      "A zoological park and botanical garden located near Bhubaneswar, known as a major wildlife and nature destination.",
    latitude: 20.3974,
    longitude: 85.8175,
    href: "/places/nandankanan-zoological-park",
  },
  {
    id: 9,
    name: "Unit 1 Market",
    slug: "unit-1-market",
    category: "shopping",
    description:
      "A well-known market area in Bhubaneswar offering a variety of shopping experiences.",
    latitude: 20.2685,
    longitude: 85.8400,
    href: "/places/unit-1-market",
  },
  {
    id: 10,
    name: "Esplanade One",
    slug: "esplanade-one",
    category: "shopping",
    description:
      "A shopping mall and retail destination in Bhubaneswar with a range of shopping and leisure options.",
    latitude: 20.3500,
    longitude: 85.8190,
    href: "/places/esplanade-one",
  },
];


export type EventCategory =
  | "cultural"
  | "music"
  | "food"
  | "community"
  | "exhibition";

export interface CityEvent {
  id: number;
  title: string;
  slug: string;
  category: EventCategory;
  description: string;
  excerpt: string;
  venue: string;
  image: string;
  startDate: string | null;
  endDate: string | null;
  startTime: string | null;
  price: string;
  featured: boolean;
  status: "draft" | "published";
}

export const events: CityEvent[] = [
  {
    id: 1,
    title: "Odisha Cultural Festival",
    slug: "odisha-cultural-festival",
    category: "cultural",
    description:
      "Celebrate the rich cultural heritage of Odisha through traditional dance, music, art and local traditions.",
    excerpt: "Discover the art and cultural heritage of Odisha.",
    venue: "Venue to be confirmed",
    image: "",
    startDate: null,
    endDate: null,
    startTime: null,
    price: "To be announced",
    featured: true,
    status: "draft",
  },
  {
    id: 2,
    title: "Music and Live Performance",
    slug: "music-and-live-performance",
    category: "music",
    description:
      "Enjoy an exciting music experience featuring live performances and local musical talent.",
    excerpt: "Experience live music and local performances.",
    venue: "Venue to be confirmed",
    image: "",
    startDate: null,
    endDate: null,
    startTime: null,
    price: "To be announced",
    featured: true,
    status: "draft",
  },
  {
    id: 3,
    title: "Odia Food and Flavours",
    slug: "odia-food-and-flavours",
    category: "food",
    description:
      "Explore the delicious flavours of Odisha through traditional dishes, local delicacies and regional specialities.",
    excerpt: "Explore the traditional flavours of Odisha.",
    venue: "Venue to be confirmed",
    image: "",
    startDate: null,
    endDate: null,
    startTime: null,
    price: "To be announced",
    featured: true,
    status: "draft",
  },
  {
    id: 4,
    title: "Community Celebration",
    slug: "community-celebration",
    category: "community",
    description:
      "A community gathering celebrating togetherness, local culture and shared experiences.",
    excerpt: "Celebrate community, culture and togetherness.",
    venue: "Venue to be confirmed",
    image: "",
    startDate: null,
    endDate: null,
    startTime: null,
    price: "To be announced",
    featured: false,
    status: "draft",
  },
  {
    id: 5,
    title: "Art and Handicraft Exhibition",
    slug: "art-and-handicraft-exhibition",
    category: "exhibition",
    description:
      "Discover creative artwork, traditional handicrafts and the craftsmanship of local artists.",
    excerpt: "Explore local artwork and traditional handicrafts.",
    venue: "Venue to be confirmed",
    image: "",
    startDate: null,
    endDate: null,
    startTime: null,
    price: "To be announced",
    featured: false,
    status: "draft",
  },
  {
    id: 6,
    title: "City Community Gathering",
    slug: "city-community-gathering",
    category: "community",
    description:
      "Connect with the Bhubaneswar community through local activities, conversations and shared experiences.",
    excerpt: "Connect with the people and community of Bhubaneswar.",
    venue: "Venue to be confirmed",
    image: "",
    startDate: null,
    endDate: null,
    startTime: null,
    price: "To be announced",
    featured: false,
    status: "draft",
  },
];

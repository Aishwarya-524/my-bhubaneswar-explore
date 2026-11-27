
export type CafeCategory = "coffee" | "modern" | "desserts";

export interface Cafe {
  id: number;
  name: string;
  slug: string;
  category: CafeCategory;
  description: string;
  shortDescription: string;
  location: string;
  image: string;
  featured: boolean;
  highlights: string[];
}

export const cafes: Cafe[] = [
  {
    id: 1,
    name: "Cozy Coffee Spaces",
    slug: "cozy-coffee-spaces",
    category: "coffee",
    description:
      "Discover the relaxed side of cafe culture in Bhubaneswar. Explore coffee experiences, comfortable surroundings and inviting spaces for conversations, reading or taking a break from a busy day.",
    shortDescription:
      "Explore coffee experiences and comfortable spaces for relaxing.",
    location: "Bhubaneswar",
    image:
      "https://images.unsplash.com/photo-1442512595331-e89e73853f31?q=85&w=900&auto=format&fit=crop",
    featured: true,
    highlights: [
      "Coffee and beverage experiences",
      "Comfortable cafe surroundings",
      "Spaces for conversations and relaxation",
    ],
  },
  {
    id: 2,
    name: "Modern Cafe Culture",
    slug: "modern-cafe-culture",
    category: "modern",
    description:
      "Explore contemporary cafe culture through stylish interiors, a variety of beverages and casual dining experiences. Discover the kind of modern cafe atmosphere that makes meeting friends or taking a break enjoyable.",
    shortDescription:
      "Discover contemporary cafe settings and casual dining experiences.",
    location: "Bhubaneswar",
    image:
      "https://images.unsplash.com/photo-1554118811-1e0d58224f24?q=85&w=900&auto=format&fit=crop",
    featured: true,
    highlights: [
      "Contemporary cafe interiors",
      "Coffee and refreshing beverages",
      "Casual dining and social experiences",
    ],
  },
  {
    id: 3,
    name: "Dessert & Bakery Corners",
    slug: "dessert-bakery-corners",
    category: "desserts",
    description:
      "Discover dessert and bakery experiences, from pastries and cakes to other sweet treats. This category highlights the enjoyable side of café visits for anyone with a sweet tooth.",
    shortDescription:
      "Explore cakes, pastries and other bakery-inspired treats.",
    location: "Bhubaneswar",
    image:
      "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=85&w=900&auto=format&fit=crop",
    featured: true,
    highlights: [
      "Cakes and pastries",
      "Bakery-inspired treats",
      "Dessert and snack experiences",
    ],
  },
  {
    id: 4,
    name: "Coffee & Conversation",
    slug: "coffee-and-conversation",
    category: "coffee",
    description:
      "Explore the idea of a relaxed coffee break in Bhubaneswar. Whether meeting friends, catching up with someone or enjoying some quiet time, this category focuses on casual coffee experiences.",
    shortDescription:
      "Find inspiration for a relaxed coffee break or catch-up.",
    location: "Bhubaneswar",
    image:
      "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?q=85&w=900&auto=format&fit=crop",
    featured: false,
    highlights: [
      "Coffee break inspiration",
      "Casual meetups with friends",
      "Relaxed café experiences",
    ],
  },
  {
    id: 5,
    name: "Cafe & Refreshments",
    slug: "cafe-and-refreshments",
    category: "modern",
    description:
      "Explore casual café experiences and refreshing beverage options. This category provides inspiration for discovering places to enjoy a drink and take a comfortable break around Bhubaneswar.",
    shortDescription:
      "Discover casual cafe experiences and refreshing beverages.",
    location: "Bhubaneswar",
    image:
      "https://images.unsplash.com/photo-1493857671505-72967e2e2760?q=85&w=900&auto=format&fit=crop",
    featured: false,
    highlights: [
      "Refreshing beverage experiences",
      "Casual cafe settings",
      "Ideas for a relaxed visit",
    ],
  },
  {
    id: 6,
    name: "Sweet Treats & Pastries",
    slug: "sweet-treats-and-pastries",
    category: "desserts",
    description:
      "Explore the sweeter side of cafe culture with bakery-inspired treats, pastries and dessert ideas. Discover inspiration for enjoying something sweet during your next cafe visit.",
    shortDescription:
      "Discover pastries, bakery favourites and sweet treats.",
    location: "Bhubaneswar",
    image:
      "https://images.unsplash.com/photo-1488477181946-6428a0291777?q=85&w=900&auto=format&fit=crop",
    featured: false,
    highlights: [
      "Pastry and bakery inspiration",
      "Sweet treats and desserts",
      "Ideas for an afternoon snack",
    ],
  },
];

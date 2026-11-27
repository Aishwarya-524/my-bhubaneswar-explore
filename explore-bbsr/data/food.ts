
export type FoodCategory =
  | "odia"
  | "street-food"
  | "restaurants";

export interface FoodPlace {
  id: number;
  name: string;
  slug: string;
  category: FoodCategory;
  description: string;
  shortDescription: string;
  location: string;
  image: string;
  featured: boolean;
  highlights: string[];
}

export const foodPlaces: FoodPlace[] = [
  {
    id: 1,
    name: "Odia Traditional Cuisine",
    slug: "odia-traditional-cuisine",
    category: "odia",
    description:
      "Odia cuisine reflects the food traditions of Odisha, with rice, dal, seasonal vegetables, lentils and distinctive regional preparations. Discover traditional flavours and dishes that form an important part of everyday food culture across the state.",
    shortDescription:
      "Discover the traditional flavours and culinary heritage of Odisha.",
    location: "Bhubaneswar",
    image:
      "https://images.unsplash.com/photo-1546833999-b9f581a1996d?q=85&w=900&auto=format&fit=crop",
    featured: true,
    highlights: [
      "Explore traditional Odia food culture",
      "Discover rice-based meals and regional preparations",
      "Learn about local ingredients and culinary traditions",
    ],
  },
  {
    id: 2,
    name: "Dahibara Aloodum",
    slug: "dahibara-aloodum",
    category: "street-food",
    description:
      "Dahibara Aloodum is one of Odisha's best-known street-food combinations. It brings together soft lentil dumplings soaked in yoghurt-based preparation and flavourful aloodum, a spiced potato curry. The combination is especially associated with the street-food culture of Cuttack and is also enjoyed in Bhubaneswar.",
    shortDescription:
      "Explore Odisha's much-loved combination of dahibara and spicy aloodum.",
    location: "Bhubaneswar",
    image:
      "https://images.unsplash.com/photo-1601050690597-df0568f70950?q=85&w=900&auto=format&fit=crop",
    featured: true,
    highlights: [
      "Soft lentil dumplings served with yoghurt",
      "Flavourful spiced potato curry",
      "A popular speciality of Odisha's street-food culture",
    ],
  },
  {
    id: 3,
    name: "Chhena Poda",
    slug: "chhena-poda",
    category: "odia",
    description:
      "Chhena Poda is a famous traditional dessert from Odisha. Prepared with chhena, sugar and other ingredients, the mixture is baked until the outside develops a distinctive caramelised layer. It is one of the state's best-known sweet specialities.",
    shortDescription:
      "Discover Odisha's distinctive baked chhena dessert.",
    location: "Bhubaneswar",
    image:
      "https://images.unsplash.com/photo-1488477181946-6428a0291777?q=85&w=900&auto=format&fit=crop",
    featured: true,
    highlights: [
      "Prepared using chhena",
      "Distinctive baked and caramelised exterior",
      "A celebrated traditional Odia dessert",
    ],
  },
  {
    id: 4,
    name: "Rasagola",
    slug: "rasagola",
    category: "odia",
    description:
      "Odisha has a rich tradition of chhena-based sweets, including its own celebrated rasagola. These soft, round sweets are prepared from chhena and cooked in sugar syrup, making them a familiar part of the region's sweet-making heritage.",
    shortDescription:
      "Explore Odisha's celebrated chhena-based sweet tradition.",
    location: "Bhubaneswar",
    image:
      "https://images.unsplash.com/photo-1571167366136-b57e07761625?q=85&w=900&auto=format&fit=crop",
    featured: false,
    highlights: [
      "Made using chhena",
      "Soft texture and sugar syrup",
      "Part of Odisha's traditional sweet-making culture",
    ],
  },
  {
    id: 5,
    name: "Gupchup",
    slug: "gupchup",
    category: "street-food",
    description:
      "Gupchup is a popular street snack enjoyed across Odisha. Crisp, hollow puris are filled with potato, spices and tangy flavoured water. It is a familiar part of the state's street-food culture and is often enjoyed as a quick snack.",
    shortDescription:
      "Try crispy puris filled with tangy, spicy and flavourful fillings.",
    location: "Bhubaneswar",
    image:
      "https://images.unsplash.com/photo-1601050690117-94f5f6fa8bd7?q=85&w=900&auto=format&fit=crop",
    featured: false,
    highlights: [
      "Crispy hollow puris",
      "Tangy flavoured water and spiced fillings",
      "A popular street snack across Odisha",
    ],
  },
  {
    id: 6,
    name: "Local Restaurants",
    slug: "local-restaurants",
    category: "restaurants",
    description:
      "Bhubaneswar offers a variety of dining experiences, including places serving traditional Odia meals, popular Indian dishes and international cuisine. Explore the city's restaurant scene and discover dining options that suit different tastes.",
    shortDescription:
      "Explore different dining experiences and restaurant options in Bhubaneswar.",
    location: "Bhubaneswar",
    image:
      "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=85&w=900&auto=format&fit=crop",
    featured: true,
    highlights: [
      "Discover different dining experiences",
      "Explore regional and Indian cuisine",
      "Find restaurant options across the city",
    ],
  },
];

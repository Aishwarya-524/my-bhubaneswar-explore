
export type PlaceCategory =
  | "temples"
  | "heritage"
  | "nature"
  | "shopping";

export interface Place {
  id: number;
  name: string;
  slug: string;
  category: PlaceCategory;
  description: string;
  shortDescription: string;
  location: string;
  image: string;
  featured: boolean;
  highlights: string[];
}

export const places: Place[] = [
  {
    id: 1,
    name: "Lingaraj Temple",
    slug: "lingaraj-temple",
    category: "temples",
    description:
      "Lingaraj Temple is one of the most significant historic temples in Bhubaneswar. Located in the Old Town, it is renowned for its Kalinga-style architecture, intricate stone carvings and important place in the city's cultural and religious heritage.",
    shortDescription:
      "Discover Bhubaneswar's iconic temple and remarkable Kalinga architecture.",
    location: "Old Town, Bhubaneswar",
    image:
      "https://images.unsplash.com/photo-1606293926075-69a00dbfde81?w=900",
    featured: true,
    highlights: [
      "Explore traditional Kalinga-style temple architecture",
      "Observe intricate stone carvings and architectural details",
      "Discover an important landmark in Bhubaneswar's heritage",
    ],
  },
  {
    id: 2,
    name: "Rajarani Temple",
    slug: "rajarani-temple",
    category: "temples",
    description:
      "Rajarani Temple is a celebrated architectural landmark in Bhubaneswar, admired for its sculptural decorations, detailed stone carvings and distinctive Kalinga-style design. Its artistic details make it an important destination for visitors interested in Odisha's architectural heritage.",
    shortDescription:
      "Explore elegant temple architecture and detailed stone sculptures.",
    location: "Bhubaneswar, Odisha",
    image:
      "https://images.unsplash.com/photo-1548013146-72479768bada?w=900",
    featured: true,
    highlights: [
      "Admire detailed stone sculptures",
      "Explore distinctive Kalinga-style architecture",
      "Discover an important example of Odisha's temple heritage",
    ],
  },
  {
    id: 3,
    name: "Mukteswar Temple",
    slug: "mukteswar-temple",
    category: "temples",
    description:
      "Mukteswar Temple is one of Bhubaneswar's notable historic temples, known for its graceful proportions, elaborate carvings and beautifully decorated arched gateway. It is an important destination for understanding the artistic development of Kalinga temple architecture.",
    shortDescription:
      "Visit a historic temple famous for its beautifully decorated gateway.",
    location: "Old Town, Bhubaneswar",
    image:
      "https://images.unsplash.com/photo-1561361513-2d000a50f0dc?w=900",
    featured: false,
    highlights: [
      "Explore the ornate arched gateway",
      "Observe detailed stone sculptures",
      "Discover the evolution of Kalinga temple architecture",
    ],
  },
  {
    id: 4,
    name: "Dhauli Shanti Stupa",
    slug: "dhauli-shanti-stupa",
    category: "heritage",
    description:
      "Dhauli Shanti Stupa is a prominent Buddhist peace monument near Bhubaneswar. The Dhauli region is historically associated with the Kalinga War and Emperor Ashoka's transformation, making it an important destination for exploring Odisha's history and Buddhist heritage.",
    shortDescription:
      "Discover a Buddhist peace monument connected with the history of Dhauli.",
    location: "Dhauli, near Bhubaneswar",
    image:
      "https://images.unsplash.com/photo-1605649487212-47bdab064df7?w=900",
    featured: true,
    highlights: [
      "Explore the Buddhist peace monument",
      "Learn about the historical significance of Dhauli",
      "Discover the region's connection with Emperor Ashoka",
    ],
  },
  {
    id: 5,
    name: "Udayagiri Caves",
    slug: "udayagiri-caves",
    category: "heritage",
    description:
      "Udayagiri Caves are an important group of ancient rock-cut monuments near Bhubaneswar. Associated with Jain heritage, the caves are known for their carved chambers, sculptures and inscriptions, offering visitors a glimpse into the region's ancient history.",
    shortDescription:
      "Discover ancient rock-cut caves, sculptures and Jain heritage.",
    location: "Udayagiri, near Bhubaneswar",
    image:
      "https://images.unsplash.com/photo-1561361513-2d000a50f0dc?w=900",
    featured: false,
    highlights: [
      "Explore ancient rock-cut cave structures",
      "Discover Jain historical and cultural heritage",
      "Observe carved architectural details and sculptures",
    ],
  },
  {
    id: 6,
    name: "Khandagiri Caves",
    slug: "khandagiri-caves",
    category: "heritage",
    description:
      "Khandagiri Caves are a group of ancient rock-cut monuments near Bhubaneswar. Together with the nearby Udayagiri Caves, they form an important part of Odisha's Jain heritage and provide insight into the region's ancient history and architecture.",
    shortDescription:
      "Explore ancient Jain cave monuments and Odisha's historical heritage.",
    location: "Khandagiri, near Bhubaneswar",
    image:
      "https://images.unsplash.com/photo-1518005020951-eccb494ad742?w=900",
    featured: false,
    highlights: [
      "Discover ancient Jain cave monuments",
      "Explore historic rock-cut architecture",
      "Learn about the heritage of the Khandagiri region",
    ],
  },
  {
    id: 7,
    name: "Ekamra Kanan",
    slug: "ekamra-kanan",
    category: "nature",
    description:
      "Ekamra Kanan is a green recreational destination in Bhubaneswar, known for its garden environment and landscaped spaces. It offers visitors an opportunity to enjoy greenery and spend time outdoors within the city.",
    shortDescription:
      "Enjoy landscaped gardens and a green recreational space in the city.",
    location: "Nayapalli, Bhubaneswar",
    image:
      "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=900",
    featured: false,
    highlights: [
      "Explore landscaped garden spaces",
      "Enjoy a green recreational environment",
      "Spend time outdoors in Bhubaneswar",
    ],
  },
  {
    id: 8,
    name: "Nandankanan Zoological Park",
    slug: "nandankanan-zoological-park",
    category: "nature",
    description:
      "Nandankanan Zoological Park is a well-known wildlife destination near Bhubaneswar. The park is associated with zoological and botanical attractions and offers visitors opportunities to learn about wildlife and nature conservation.",
    shortDescription:
      "Discover wildlife, nature and conservation near Bhubaneswar.",
    location: "Barang, near Bhubaneswar",
    image:
      "https://images.unsplash.com/photo-1472396961693-142e6e269027?w=900",
    featured: true,
    highlights: [
      "Explore zoological park attractions",
      "Learn about wildlife and conservation",
      "Discover the natural surroundings of the area",
    ],
  },
  {
    id: 9,
    name: "Unit 1 Market",
    slug: "unit-1-market",
    category: "shopping",
    description:
      "Unit 1 Market is a popular shopping area in Bhubaneswar where visitors can explore local retail shops and experience everyday city life. It represents one of the city's familiar shopping destinations.",
    shortDescription:
      "Explore local retail shops and Bhubaneswar's everyday shopping culture.",
    location: "Unit 1, Bhubaneswar",
    image:
      "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=900",
    featured: false,
    highlights: [
      "Explore local retail shops",
      "Experience everyday shopping in Bhubaneswar",
      "Discover a familiar city shopping destination",
    ],
  },
  {
    id: 10,
    name: "Esplanade One",
    slug: "esplanade-one",
    category: "shopping",
    description:
      "Esplanade One is a modern shopping and entertainment destination in Bhubaneswar. Visitors can explore retail outlets, dining options and entertainment facilities within the shopping complex.",
    shortDescription:
      "Explore shopping, dining and entertainment at a modern city destination.",
    location: "Rasulgarh, Bhubaneswar",
    image:
      "https://images.unsplash.com/photo-1519567241046-7f570eee3ce6?w=900",
    featured: false,
    highlights: [
      "Explore retail shopping options",
      "Discover dining facilities",
      "Enjoy entertainment options within the complex",
    ],
  },
];

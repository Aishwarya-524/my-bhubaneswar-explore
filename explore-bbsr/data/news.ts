
export type NewsCategory =
  | "city-updates"
  | "culture"
  | "tourism"
  | "community";

export interface NewsArticle {
  id: number;
  title: string;
  slug: string;
  category: NewsCategory;
  excerpt: string;
  content: string[];
  image: string;
  featured: boolean;
  publishedAt: string | null;
  status: "draft" | "published";
}

export const newsArticles: NewsArticle[] = [
  {
    id: 1,
    title: "Discover the Heritage and History of Bhubaneswar",
    slug: "heritage-and-history-of-bhubaneswar",
    category: "culture",
    excerpt:
      "Explore the historic temples, distinctive architecture and cultural heritage of Bhubaneswar.",
    content: [
      "Bhubaneswar is known for its historic temples and distinctive Kalinga-style architecture, which contribute to the city's cultural identity.",
      "Its heritage sites offer opportunities to explore traditional architecture, artistic details and the region's history.",
      "This is an editorial starter draft. Verify historical information and references with reliable sources before publication.",
    ],
    image:
      "https://images.unsplash.com/photo-1606293926075-69a00dbfde81",
    featured: true,
    publishedAt: null,
    status: "draft",
  },
  {
    id: 2,
    title: "Explore the Famous Temples of the Temple City",
    slug: "famous-temples-of-bhubaneswar",
    category: "tourism",
    excerpt:
      "Discover the temple architecture, historic landmarks and heritage attractions of Bhubaneswar.",
    content: [
      "Bhubaneswar is home to numerous historic temples that reflect the architectural and religious traditions of Odisha.",
      "Exploring these landmarks provides visitors with an opportunity to appreciate traditional architecture and the city's heritage.",
      "This is an editorial starter draft. Verify individual temple details, visitor information and access guidelines before publication.",
    ],
    image:
      "https://images.unsplash.com/photo-1548013146-72479768bada",
    featured: true,
    publishedAt: null,
    status: "draft",
  },
  {
    id: 3,
    title: "Experience the Traditional Flavours of Odisha",
    slug: "traditional-flavours-of-odisha",
    category: "culture",
    excerpt:
      "Explore traditional Odia dishes, regional flavours and the food culture of Odisha.",
    content: [
      "Odia cuisine features a variety of traditional dishes, regional ingredients and distinctive cooking styles.",
      "Exploring local food is a way for visitors to experience another part of Odisha's cultural heritage.",
      "This is an editorial starter draft. Review food descriptions and regional references before publication.",
    ],
    image:
      "https://images.unsplash.com/photo-1547592180-85f173990554",
    featured: false,
    publishedAt: null,
    status: "draft",
  },
  {
    id: 4,
    title: "Explore Green Spaces Around Bhubaneswar",
    slug: "green-spaces-around-bhubaneswar",
    category: "tourism",
    excerpt:
      "Discover parks, gardens and nature destinations for outdoor recreation and relaxation.",
    content: [
      "Parks, gardens and other green spaces offer opportunities to enjoy outdoor activities and take a break from the busy city environment.",
      "Nature destinations around Bhubaneswar can add variety to a visitor's city itinerary.",
      "This is an editorial starter draft. Verify destination details, accessibility and visitor information before publication.",
    ],
    image:
      "https://images.unsplash.com/photo-1441974231531-c6227db76b6e",
    featured: false,
    publishedAt: null,
    status: "draft",
  },
  {
    id: 5,
    title: "Celebrating the Art and Culture of Odisha",
    slug: "art-and-culture-of-odisha",
    category: "community",
    excerpt:
      "Discover Odisha's artistic traditions, handicrafts and cultural expressions.",
    content: [
      "Odisha has a rich tradition of visual arts, handicrafts, dance and other cultural expressions.",
      "Traditional craftsmanship and artistic practices contribute to the cultural identity of the region.",
      "This is an editorial starter draft. Verify descriptions of specific art forms and crafts before publication.",
    ],
    image:
      "https://images.unsplash.com/photo-1577083552431-6e5fd01aa342",
    featured: false,
    publishedAt: null,
    status: "draft",
  },
  {
    id: 6,
    title: "Getting Around Bhubaneswar: A Visitor's Guide",
    slug: "getting-around-bhubaneswar",
    category: "city-updates",
    excerpt:
      "Understand the different transport options visitors can consider when exploring Bhubaneswar.",
    content: [
      "Visitors can explore Bhubaneswar using different forms of local transportation.",
      "Transport options, routes and availability may change. Check official transport sources before planning a journey.",
      "This is an editorial starter draft and does not provide verified live transport information, current fares or schedules.",
    ],
    image:
      "https://images.unsplash.com/photo-1519501025264-65ba15a82390",
    featured: false,
    publishedAt: null,
    status: "draft",
  },
];

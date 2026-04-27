export type HairstyleCategory = "Braids" | "Wigs" | "Natural Hair";

export type HairstyleItem = {
  id: number;
  title: string;
  category: HairstyleCategory;
  price: string;
  duration: string;
  image: string;
  featured?: boolean;
};

export const hairstyles: HairstyleItem[] = [
  {
    id: 1,
    title: "Waist-Length Knotless Braids",
    category: "Braids",
    price: "$180",
    duration: "4h",
    image:
      "https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?auto=format&fit=crop&w=1000&q=80",
    featured: true,
  },
  {
    id: 2,
    title: "Feed-In Cornrow Design",
    category: "Braids",
    price: "$140",
    duration: "3h",
    image:
      "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=1000&q=80",
    featured: true,
  },
  {
    id: 3,
    title: "Glueless Bob Wig Install",
    category: "Wigs",
    price: "$160",
    duration: "2h",
    image:
      "https://images.unsplash.com/photo-1519699047748-de8e457a634e?auto=format&fit=crop&w=1000&q=80",
    featured: true,
  },
  {
    id: 4,
    title: "Body Wave Lace Install",
    category: "Wigs",
    price: "$190",
    duration: "2.5h",
    image:
      "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=1000&q=80",
  },
  {
    id: 5,
    title: "Silk Press + Trim",
    category: "Natural Hair",
    price: "$95",
    duration: "1.5h",
    image:
      "https://images.unsplash.com/photo-1616683693504-3ea7e9ad6fec?auto=format&fit=crop&w=1000&q=80",
    featured: true,
  },
  {
    id: 6,
    title: "Natural Twist Set",
    category: "Natural Hair",
    price: "$110",
    duration: "2h",
    image:
      "https://images.unsplash.com/photo-1594824025947-d902d8f3f2d0?auto=format&fit=crop&w=1000&q=80",
  },
  {
    id: 7,
    title: "Boho Braids",
    category: "Braids",
    price: "$200",
    duration: "4.5h",
    image:
      "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=1000&q=80",
  },
  {
    id: 8,
    title: "Closure Wig Refresh",
    category: "Wigs",
    price: "$120",
    duration: "1.5h",
    image:
      "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=1000&q=80",
  },
  {
    id: 9,
    title: "Hydration Curl Styling",
    category: "Natural Hair",
    price: "$85",
    duration: "1h",
    image:
      "https://images.unsplash.com/photo-1605497788044-5a32c7078486?auto=format&fit=crop&w=1000&q=80",
  },
];

export const featuredHairstyles = hairstyles.filter((style) => style.featured);

export const categories: HairstyleCategory[] = ["Braids", "Wigs", "Natural Hair"];

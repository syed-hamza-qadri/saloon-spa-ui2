export interface ServiceItem {
  id: string;
  title: string;
  image: string;
}

export interface PriceItem {
  name: string;
  duration: string;
  price: string;
}

export interface PriceCategory {
  category: string;
  items: PriceItem[];
}

export interface TestimonialItem {
  id: string;
  name: string;
  text: string;
  role: string;
  avatar: string;
}

export interface GalleryItem {
  id: string;
  image: string;
  title: string;
}

// Exact image paths from our generated assets
export const IMAGES = {
  heroModel: "/src/assets/images/okinawa_hero_model_1782936859821.jpg",
  eye: "/src/assets/images/okinawa_eye_1782936876284.jpg",
  cellular: "/src/assets/images/okinawa_cellular_1782936894997.jpg",
  moss: "/src/assets/images/okinawa_moss_1782936912948.jpg",
  map: "/src/assets/images/okinawa_map_1782936940881.jpg",
};

export const SERVICES: ServiceItem[] = [
  {
    id: "facial",
    title: "Facial Treatments",
    image: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&q=80&w=600",
  },
  {
    id: "body",
    title: "Body Treatments",
    image: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&q=80&w=600",
  },
  {
    id: "hair",
    title: "Hair Styling",
    image: "https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&q=80&w=600",
  },
  {
    id: "nails",
    title: "Nails & pedicure",
    image: "https://images.unsplash.com/photo-1604654894610-df49068873ae?auto=format&fit=crop&q=80&w=600",
  },
];

export const PRICES: PriceCategory[] = [
  {
    category: "Hair Styling",
    items: [
      { name: "Haircut + blow-dry", duration: "1 h 30 min", price: "75 €" },
      { name: "Mans Haircut", duration: "1 h", price: "65 €" },
      { name: "Kids Haircut", duration: "1 h", price: "65 €" },
      { name: "Total Blonde", duration: "3 h 30 min", price: "220 €" },
      { name: "Contouring highlights", duration: "3 h 30 min", price: "150 €" },
    ],
  },
  {
    category: "Nails & pedicure",
    items: [
      { name: "Classic manicure", duration: "1 h 30 min", price: "45 €" },
      { name: "File manicure", duration: "1 h", price: "65 €" },
      { name: "Man manicure", duration: "1 h", price: "45 €" },
      { name: "Japan manicure", duration: "1 h 30 min", price: "55 €" },
      { name: "Gel polish", duration: "45 min", price: "30 €" },
    ],
  },
  {
    category: "Facial Treatments",
    items: [
      { name: "Makeup", duration: "1 h", price: "50 €" },
      { name: "Consultation", duration: "30 min", price: "0 €" },
      { name: "HydraFacial Platinum", duration: "1 h 30 min", price: "150 €" },
      { name: "HydraFacial Deluxe", duration: "45 min", price: "95 €" },
      { name: "Deep Cleansing", duration: "1 h", price: "70 €" },
    ],
  },
];

export const GALLERY: GalleryItem[] = [
  {
    id: "g1",
    image: "https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?auto=format&fit=crop&q=80&w=600",
    title: "Blonde Wavy Blowout",
  },
  {
    id: "g2",
    image: "https://images.unsplash.com/photo-1605497746444-ac9dbd324ce8?auto=format&fit=crop&q=80&w=600",
    title: "Textured Curtain Bangs",
  },
  {
    id: "g3",
    image: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&q=80&w=600",
    title: "Voluminous Layered Waves",
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: "t1",
    name: "Natalie",
    role: "Regular Client",
    text: "Exceptional service and attention to detail. I felt truly cared for from start to finish.",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=150",
  },
  {
    id: "t2",
    name: "Anastasiia",
    role: "Regular Client",
    text: "Beautiful salon with a calm atmosphere and highly professional staff. My facial results were visible immediately.",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150",
  },
  {
    id: "t3",
    name: "Sophia",
    role: "Regular Client",
    text: "I booked a massage and it exceeded my expectations. The environment is spotless, relaxing, and beautifully designed. You can truly feel the professionalism and expertise of the team. I will definitely return.",
    avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=150",
  },
  {
    id: "t4",
    name: "Amelia",
    role: "Regular Client",
    text: "I purchased professional skincare products recommended by my therapist, and they have transformed my daily routine. I appreciate that they only suggest products that genuinely match your needs. Very trustworthy team.",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150",
  },
];

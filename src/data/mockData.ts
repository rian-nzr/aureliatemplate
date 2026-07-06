export interface Property {
  id: number;
  title: string;
  price: number;
  location: string;
  city: string;
  type: string;
  beds: number;
  baths: number;
  sqft: number;
  status: 'Sale' | 'Rent';
  image: string;
  description: string;
  amenities: string[];
  gallery: string[];
  coordinates: { lat: number; lng: number };
  agentId: number;
  featured?: boolean;
}

export interface Agent {
  id: number;
  name: string;
  role: string;
  experience: string;
  sales: string;
  phone: string;
  whatsapp: string;
  email: string;
  image: string;
  bio: string;
  specialties: string[];
}

export interface Testimonial {
  id: number;
  name: string;
  role: string;
  quote: string;
  rating: number;
  property: string;
  avatar: string;
}

export const agents: Agent[] = [
  {
    id: 1,
    name: "Alexander Vance",
    role: "Founder & Managing Director",
    experience: "15+ Years in Luxury Real Estate",
    sales: "$850M+ Career Sales Volume",
    phone: "+1 (310) 555-0190",
    whatsapp: "13105550190",
    email: "alexander@aureliaestates.com",
    image: "/images/agent1.jpg",
    bio: "Alexander Vance has been a dominant force in the high-end residential market for over 15 years. Specializing in ultra-luxury estates in Beverly Hills, Bel Air, and Malibu, Alexander represents some of the world's most discerning buyers and sellers. Known for his absolute discretion, meticulous attention to detail, and unparalleled negotiation expertise.",
    specialties: ["Ultra-Luxury Estates", "Waterfront Properties", "Off-Market Listings", "Investment Portfolio Management"]
  },
  {
    id: 2,
    name: "Eleanor Sterling",
    role: "Senior Partner & Luxury Specialist",
    experience: "12+ Years in High-End Residential",
    sales: "$620M+ Career Sales Volume",
    phone: "+1 (212) 555-0145",
    whatsapp: "12125550145",
    email: "eleanor@aureliaestates.com",
    image: "/images/agent2.jpg",
    bio: "Eleanor Sterling brings a refined eye and absolute dedication to her clients. Specializing in prime Manhattan penthouses, historic Greenwich estates, and exclusive vacation properties, she has built a reputation for crafting seamless, high-value transactions. Her background in interior architecture provides her clients with a unique, value-add perspective.",
    specialties: ["Manhattan Penthouses", "Historic Manors", "Architectural Masterpieces", "International Client Advisory"]
  }
];

export const properties: Property[] = [
  {
    id: 1,
    title: "The Aurelia Infinity Villa",
    price: 12500000,
    location: "9240 Bel Air Road, Bel Air, CA",
    city: "Los Angeles",
    type: "Villa",
    beds: 6,
    baths: 8,
    sqft: 9200,
    status: "Sale",
    image: "/images/hero-villa.jpg",
    description: "An architectural masterpiece perched in the prestigious hills of Bel Air, offering unparalleled panoramic views of the city skyline and Pacific Ocean. This contemporary estate features soaring high ceilings, floor-to-ceiling glass walls, and a seamless indoor-outdoor flow leading to a breathtaking 75-foot infinity pool. Crafted with the finest custom materials including imported Italian marble, custom white oak cabinetry, and state-of-the-art wellness systems.",
    amenities: ["Infinity Pool", "Home Cinema", "1,000-Bottle Wine Cellar", "Private Spa & Wellness Center", "Smart Home Automation", "7-Car Gallery Garage", "24/7 Guard Gated"],
    gallery: ["/images/hero-villa.jpg", "/images/penthouse.jpg", "/images/modern-mansion.jpg"],
    coordinates: { lat: 34.0837, lng: -118.4468 },
    agentId: 1,
    featured: true
  },
  {
    id: 2,
    title: "The Skyline Penthouse",
    price: 8900000,
    location: "730 Fifth Avenue, Manhattan, NY",
    city: "New York",
    type: "Penthouse",
    beds: 4,
    baths: 4.5,
    sqft: 4800,
    status: "Sale",
    image: "/images/penthouse.jpg",
    description: "Suspended high above Manhattan, this half-floor penthouse residence defines luxury urban living. Floor-to-ceiling windows wrap around the entire residence, framing spectacular, unobstructed views of Central Park and the East River. Featuring bespoke architectural details, a custom gourmet chef's kitchen with Gaggenau appliances, and a private terrace that offers a serene escape from the city below.",
    amenities: ["24/7 Concierge", "Private Elevator Access", "Panoramic Skyline Views", "Wrap-around Terrace", "Professional Chef's Kitchen", "Private Fitness Room", "Valet Parking"],
    gallery: ["/images/penthouse.jpg", "/images/modern-mansion.jpg", "/images/hero-villa.jpg"],
    coordinates: { lat: 40.7589, lng: -73.9851 },
    agentId: 2,
    featured: true
  },
  {
    id: 3,
    title: "Elysian Modern Mansion",
    price: 15200000,
    location: "1420 Laurel Way, Beverly Hills, CA",
    city: "Los Angeles",
    type: "Mansion",
    beds: 7,
    baths: 9,
    sqft: 12400,
    status: "Sale",
    image: "/images/modern-mansion.jpg",
    description: "Situated on a private 1.5-acre promontory in prime Beverly Hills, Elysian is a tour de force of modern architectural design. Boasting dramatic scale and meticulous craftsmanship, this estate offers a lifestyle of absolute luxury and discretion. The spectacular backyard is an entertainer's dream, featuring a custom outdoor kitchen, fire pits, and a zero-edge pool overlooking the canyon.",
    amenities: ["Zero-Edge Pool", "Private Tennis Court", "Wellness Lounge & Sauna", "Chef's Prep Kitchen", "Guest House", "State-of-the-art Security", "Solar Energy System"],
    gallery: ["/images/modern-mansion.jpg", "/images/hero-villa.jpg", "/images/penthouse.jpg"],
    coordinates: { lat: 34.0736, lng: -118.4004 },
    agentId: 1,
    featured: true
  },
  {
    id: 4,
    title: "The Somerset Classic Estate",
    price: 6750000,
    location: "45 Round Hill Road, Greenwich, CT",
    city: "Greenwich",
    type: "Estate",
    beds: 5,
    baths: 6,
    sqft: 8100,
    status: "Sale",
    image: "/images/classic-estate.jpg",
    description: "A majestic brick manor estate situated on 4 private park-like acres in Greenwich's premier residential area. Embodying classic East Coast elegance, this residence has been meticulously updated for modern living while preserving its timeless historic charm. Features a grand entry foyer, formal English gardens, and a custom mahogany library.",
    amenities: ["Formal English Gardens", "Heated Pool & Cabana", "Mahogany Library", "Tennis Court", "4 Fireplaces", "Wine Tasting Room", "Guest Carriage House"],
    gallery: ["/images/classic-estate.jpg", "/images/modern-mansion.jpg", "/images/mountain-chalet.jpg"],
    coordinates: { lat: 41.0262, lng: -73.6282 },
    agentId: 2,
    featured: false
  },
  {
    id: 5,
    title: "Aura Coastal Villa",
    price: 45000,
    location: "22400 Pacific Coast Highway, Malibu, CA",
    city: "Malibu",
    type: "Villa",
    beds: 4,
    baths: 5,
    sqft: 5500,
    status: "Rent",
    image: "/images/coastal-villa.jpg",
    description: "Experience the ultimate California beach lifestyle in this architectural waterfront masterpiece on Carbon Beach. The home features open-concept living spaces that extend seamlessly onto expansive oceanside decks. Awaken to the sound of breaking waves, cook in the custom designer kitchen, and enjoy spectacular sunset views over the Pacific.",
    amenities: ["Direct Beach Access", "Oceanfront Decks", "Outdoor Jacuzzi", "Smart Home Tech", "Glass Wine Wall", "Private Security Gate", "Surround Sound System"],
    gallery: ["/images/coastal-villa.jpg", "/images/hero-villa.jpg", "/images/penthouse.jpg"],
    coordinates: { lat: 34.0381, lng: -118.6697 },
    agentId: 1,
    featured: false
  },
  {
    id: 6,
    title: "The Obsidian Chalet",
    price: 32000,
    location: "150 Red Mountain Road, Aspen, CO",
    city: "Aspen",
    type: "Chalet",
    beds: 5,
    baths: 5.5,
    sqft: 6200,
    status: "Rent",
    image: "/images/mountain-chalet.jpg",
    description: "A stunning ski-in/ski-out modern mountain chalet nestled in the private forest of Aspen. The design blends rustic mountain warmth with sleek modern minimalism, showcasing soaring cathedral ceilings, massive floor-to-ceiling glass panels, and rich organic materials. Perfect for winter retreats or summer alpine adventures.",
    amenities: ["Ski-in / Ski-out Access", "Outdoor Heated Pool & Spa", "Stone Fireplace", "Ski Mudroom with Dryers", "Private Chef Service", "Steam Room & Sauna", "Stunning Mountain Views"],
    gallery: ["/images/mountain-chalet.jpg", "/images/modern-mansion.jpg", "/images/penthouse.jpg"],
    coordinates: { lat: 39.1911, lng: -106.8175 },
    agentId: 2,
    featured: false
  }
];

export const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "Marcus & Vivienne Thorne",
    role: "Founder, Thorne Venture Capital",
    quote: "Working with Aurelia Estates was an absolute masterclass in luxury brokerage. Alexander's discretion, knowledge of off-market inventory, and sharp execution secured us our dream Bel Air estate before it ever hit the public market. Truly peerless service.",
    rating: 5,
    property: "The Aurelia Infinity Villa",
    avatar: "/images/agent1.jpg" // We can use placeholder avatars or just small colored circles with initials
  },
  {
    id: 2,
    name: "Dr. Catherine Sterling",
    role: "Chief of Surgery",
    quote: "Eleanor's background in architecture was invaluable. She didn't just show us penthouses; she helped us understand the structural possibilities and long-term value of each space. She made a highly complex transaction feel completely effortless.",
    rating: 5,
    property: "The Skyline Penthouse",
    avatar: "/images/agent2.jpg"
  },
  {
    id: 3,
    name: "Julian de Silva",
    role: "International Art Dealer",
    quote: "The level of sophistication and concierge-level service provided by Aurelia Estates is unmatched. They anticipated every single need, coordinated flawlessly with our legal team, and ensured absolute privacy throughout. I cannot recommend them highly enough.",
    rating: 5,
    property: "Elysian Modern Mansion",
    avatar: "/images/agent1.jpg"
  }
];

export const officeDetails = {
  address: "450 North Canon Drive, Beverly Hills, CA 90210",
  phone: "+1 (310) 555-0100",
  email: "concierge@aureliaestates.com",
  whatsapp: "13105550100",
  hours: [
    { days: "Monday - Friday", time: "9:00 AM - 6:00 PM" },
    { days: "Saturday", time: "10:00 AM - 4:00 PM" },
    { days: "Sunday", time: "By Appointment Only" }
  ],
  coordinates: { lat: 34.0694, lng: -118.4013 }
};

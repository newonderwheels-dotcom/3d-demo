export type CarCategory =
  | "All"
  | "Hatchback"
  | "Sedan"
  | "SUV"
  | "MPV"
  | "Premium";

export type CarBrand = "Maruti Suzuki" | "Toyota" | "Kia";

export interface RentalCar {
  id: string;
  slug: string;
  name: string;
  shortName: string;
  brand: CarBrand;
  modelYear: string;
  variant: string;
  category: Exclude<CarCategory, "All">;
  categories: Exclude<CarCategory, "All">[];
  /** Editable demo daily rental price in Indian Rupees (INR) */
  pricePerDay: number;
  /** Optional chauffeur surcharge per day */
  chauffeurPerDay: number;
  seats: number;
  fuelType: string;
  transmission: string;
  airConditioning: string;
  luggageCapacity: string;
  mileage: string;
  engine: string;
  color: string;
  image: string;
  /** Seamless pure-white side-profile render used in the Hero 3D stage */
  heroImage?: string;
  tagline: string;
  description: string;
  highlights: string[];
  featuredRow?: 1 | 2 | 3;
}

/**
 * Centralized demo pricing map — edit any daily INR value here to update
 * the homepage hero, fleet cards, detail pages, and booking estimator.
 */
export const DEMO_DAILY_PRICING_INR: Record<string, number> = {
  baleno: 1499,
  "swift-dzire": 1799,
  swift: 1499,
  ertiga: 2499,
  "kia-carens": 2799,
  "innova-crysta": 3499,
  "innova-hycross": 3999,
  brezza: 1999,
  rumion: 2499,
  etios: 1799,
};

export const PICKUP_CITIES = [
  "Mumbai",
  "Delhi NCR",
  "Bengaluru",
  "Hyderabad",
  "Pune",
  "Chennai",
  "Jaipur",
  "Ahmedabad",
  "Kolkata",
  "Goa",
];

export const RENTAL_CARS: RentalCar[] = [
  {
    id: "baleno",
    slug: "maruti-suzuki-baleno",
    name: "Maruti Suzuki Baleno",
    shortName: "Baleno",
    brand: "Maruti Suzuki",
    modelYear: "2024",
    variant: "Alpha Petrol",
    category: "Hatchback",
    categories: ["Hatchback", "Premium"],
    pricePerDay: DEMO_DAILY_PRICING_INR.baleno,
    chauffeurPerDay: 600,
    seats: 5,
    fuelType: "Petrol",
    transmission: "Manual / AMT",
    airConditioning: "Automatic Climate AC",
    luggageCapacity: "318 L (2 Medium Bags)",
    mileage: "22.35 km/l",
    engine: "1.2L DualJet K-Series",
    color: "NEXA Silver",
    image: "/images/cars/baleno.jpg",
    heroImage: "/images/cars/baleno-hero.jpg",
    tagline: "Refined city hatchback engineered for effortless daily travel",
    description:
      "The Maruti Suzuki Baleno combines crisp urban proportions with spacious rear legroom, silent cabin refinement, and strong fuel economy. Ideal for airport transfers, city business trips, and weekend highway escapes.",
    highlights: [
      "360° parking camera & rear AC vents",
      "9-inch SmartPlay Pro+ wireless infotainment",
      "6 airbags & Electronic Stability Program",
      "Keyless entry with push-button start",
    ],
    featuredRow: 1,
  },
  {
    id: "innova-hycross",
    slug: "toyota-innova-hycross",
    name: "Toyota Innova Hycross",
    shortName: "Innova Hycross",
    brand: "Toyota",
    modelYear: "2024",
    variant: "ZX (O) Hybrid",
    category: "Premium",
    categories: ["MPV", "SUV", "Premium"],
    pricePerDay: DEMO_DAILY_PRICING_INR["innova-hycross"],
    chauffeurPerDay: 850,
    seats: 7,
    fuelType: "Strong Hybrid",
    transmission: "Automatic (e-CVT)",
    airConditioning: "Dual-Zone Auto AC + Rear Vents",
    luggageCapacity: "300 L (Expandable to 991 L)",
    mileage: "23.24 km/l",
    engine: "2.0L TNGA Strong Hybrid",
    color: "Platinum Silver",
    image: "/images/cars/innova-hycross.jpg",
    tagline: "Executive hybrid comfort built for effortless long-distance journeys",
    description:
      "Our flagship Toyota Innova Hycross redefines executive and family touring across India with whisper-quiet hybrid power, ottoman captain seats, panoramic sunroof, and commanding SUV-inspired presence.",
    highlights: [
      "Plush powered Ottoman captain seating",
      "Panoramic sunroof & ventilated front seats",
      "Whisper-quiet self-charging hybrid drive",
      "Multi-zone roof-mounted AC cooling",
    ],
    featuredRow: 1,
  },
  {
    id: "kia-carens",
    slug: "kia-carens",
    name: "Kia Carens",
    shortName: "Carens",
    brand: "Kia",
    modelYear: "2024",
    variant: "Luxury Plus",
    category: "MPV",
    categories: ["MPV", "Premium"],
    pricePerDay: DEMO_DAILY_PRICING_INR["kia-carens"],
    chauffeurPerDay: 700,
    seats: 7,
    fuelType: "Petrol / Diesel",
    transmission: "Manual / Automatic",
    airConditioning: "Auto AC with Roof Diffused Vents",
    luggageCapacity: "216 L (Fold-flat 3rd row)",
    mileage: "16.8 km/l",
    engine: "1.5L Turbo / Diesel CRDi",
    color: "Imperial Blue",
    image: "/images/cars/kia-carens.jpg",
    tagline: "Modern three-row sophistication tailored for Indian families",
    description:
      "The Kia Carens delivers contemporary design, thoughtful cabin storage across all three rows, one-touch tumble middle seats, and a serene ride quality suited equally for city errands and intercity tours.",
    highlights: [
      "One-touch electric tumble 2nd-row seat",
      "Bose audio & ambient cabin illumination",
      "Air purifier with rear AC fan control",
      "6 airbags standard across all variants",
    ],
    featuredRow: 1,
  },
  {
    id: "brezza",
    slug: "maruti-suzuki-brezza",
    name: "Maruti Suzuki Brezza",
    shortName: "Brezza",
    brand: "Maruti Suzuki",
    modelYear: "2024",
    variant: "ZXi+ Dual Tone",
    category: "SUV",
    categories: ["SUV"],
    pricePerDay: DEMO_DAILY_PRICING_INR.brezza,
    chauffeurPerDay: 650,
    seats: 5,
    fuelType: "Petrol",
    transmission: "Manual / Automatic",
    airConditioning: "Auto Climate Control + Rear Vents",
    luggageCapacity: "328 L (3 Cabin Bags)",
    mileage: "19.8 km/l",
    engine: "1.5L K-Series Smart Hybrid",
    color: "Metallic Grey",
    image: "/images/cars/brezza.jpg",
    tagline: "Commanding compact SUV ready for city roads and hill highways",
    description:
      "With high ground clearance, upright SUV visibility, and refined Smart Hybrid efficiency, the Maruti Suzuki Brezza handles monsoon streets, expressways, and scenic getaways with complete composure.",
    highlights: [
      "198 mm ground clearance for Indian roads",
      "Electric sunroof & head-up display",
      "Cruise control for highway cruising",
      "Wireless Android Auto & Apple CarPlay",
    ],
    featuredRow: 2,
  },
  {
    id: "swift-dzire",
    slug: "maruti-suzuki-swift-dzire",
    name: "Maruti Suzuki Swift Dzire",
    shortName: "Swift Dzire",
    brand: "Maruti Suzuki",
    modelYear: "2024",
    variant: "ZXi+",
    category: "Sedan",
    categories: ["Sedan"],
    pricePerDay: DEMO_DAILY_PRICING_INR["swift-dzire"],
    chauffeurPerDay: 600,
    seats: 5,
    fuelType: "Petrol / CNG",
    transmission: "Manual / AMT",
    airConditioning: "Automatic AC + Rear Vents",
    luggageCapacity: "378 L (3 Medium Bags)",
    mileage: "22.61 km/l",
    engine: "1.2L K-Series DualJet",
    color: "Pearl Arctic White",
    image: "/images/cars/swift-dzire.jpg",
    tagline: "India's favorite compact sedan for punctual everyday mobility",
    description:
      "Reliable, economical, and spacious in the back seat, the Maruti Suzuki Swift Dzire is the preferred sedan for corporate commuters, airport pickups, and relaxed weekend road trips.",
    highlights: [
      "Generous 378 L dedicated sedan boot",
      "Plush beige cabin with rear armrest",
      "Outstanding fuel efficiency on highways",
      "Smooth suspension tuned for city traffic",
    ],
    featuredRow: 2,
  },
  {
    id: "innova-crysta",
    slug: "toyota-innova-crysta",
    name: "Toyota Innova Crysta",
    shortName: "Innova Crysta",
    brand: "Toyota",
    modelYear: "2024",
    variant: "VX 2.4 Diesel",
    category: "MPV",
    categories: ["MPV", "Premium"],
    pricePerDay: DEMO_DAILY_PRICING_INR["innova-crysta"],
    chauffeurPerDay: 800,
    seats: 7,
    fuelType: "Diesel",
    transmission: "Manual",
    airConditioning: "Dual-Zone Auto AC + All-Row Vents",
    luggageCapacity: "300 L (Foldable 3rd Row)",
    mileage: "15.1 km/l",
    engine: "2.4L GD Turbo Diesel",
    color: "Platinum White Pearl",
    image: "/images/cars/innova-crysta.jpg",
    tagline: "Legendary long-haul durability and unmistakable rear-seat comfort",
    description:
      "Trusted across India for corporate delegations, weddings, and multi-day outstation journeys, the Toyota Innova Crysta pairs a robust ladder-frame ride with torquey diesel pull and expansive interior space.",
    highlights: [
      "Effortless highway torque on ghats & expressways",
      "Plush captain or bench middle-row configuration",
      "Independent rear AC blower controls",
      "Proven long-distance reliability",
    ],
    featuredRow: 2,
  },
  {
    id: "ertiga",
    slug: "maruti-suzuki-ertiga",
    name: "Maruti Suzuki Ertiga",
    shortName: "Ertiga",
    brand: "Maruti Suzuki",
    modelYear: "2024",
    variant: "ZXi+ Smart Hybrid",
    category: "MPV",
    categories: ["MPV"],
    pricePerDay: DEMO_DAILY_PRICING_INR.ertiga,
    chauffeurPerDay: 650,
    seats: 7,
    fuelType: "Petrol / CNG",
    transmission: "Manual / Automatic",
    airConditioning: "Auto Front AC + Roof Rear Vents",
    luggageCapacity: "209 L (550 L with 3rd row folded)",
    mileage: "20.51 km/l",
    engine: "1.5L K-Series Smart Hybrid",
    color: "Magma Grey",
    image: "/images/cars/ertiga.jpg",
    tagline: "Practical 7-seater comfort with class-leading ownership efficiency",
    description:
      "Whether traveling with extended family or carrying extra luggage to the airport, the Maruti Suzuki Ertiga balances flexible 7-seat utility with light steering and impressively low running costs.",
    highlights: [
      "Reclining 2nd and 3rd row seating",
      "Roof-mounted dual AC vents for rear rows",
      "Air-cooled front cup holders",
      "Smooth Smart Hybrid stop-start economy",
    ],
    featuredRow: 2,
  },
  {
    id: "swift",
    slug: "maruti-suzuki-swift",
    name: "Maruti Suzuki Swift",
    shortName: "Swift",
    brand: "Maruti Suzuki",
    modelYear: "2024",
    variant: "ZXi+",
    category: "Hatchback",
    categories: ["Hatchback"],
    pricePerDay: DEMO_DAILY_PRICING_INR.swift,
    chauffeurPerDay: 600,
    seats: 5,
    fuelType: "Petrol",
    transmission: "Manual / AMT",
    airConditioning: "Automatic Climate AC",
    luggageCapacity: "265 L (2 Cabin Bags)",
    mileage: "24.8 km/l",
    engine: "1.2L Z-Series 3-Cylinder",
    color: "Metallic Red",
    image: "/images/cars/swift.jpg",
    tagline: "Nimble, joyful hatchback built for quick urban hops",
    description:
      "Compact dimensions, crisp steering feedback, and standout fuel economy make the latest Maruti Suzuki Swift the ideal self-drive companion for solo travelers, couples, and energetic city itineraries.",
    highlights: [
      "Tight turning radius for easy city parking",
      "Wireless smartphone charging & 9-inch display",
      "Class-leading 24.8 km/l fuel economy",
      "6 airbags & hill-hold assist",
    ],
    featuredRow: 3,
  },
  {
    id: "rumion",
    slug: "toyota-rumion",
    name: "Toyota Rumion",
    shortName: "Rumion",
    brand: "Toyota",
    modelYear: "2024",
    variant: "V NeoDrive",
    category: "MPV",
    categories: ["MPV"],
    pricePerDay: DEMO_DAILY_PRICING_INR.rumion,
    chauffeurPerDay: 650,
    seats: 7,
    fuelType: "Petrol / CNG",
    transmission: "Manual / Automatic",
    airConditioning: "Auto AC + Roof-Mounted Rear Vents",
    luggageCapacity: "209 L (Expandable to 550 L)",
    mileage: "20.51 km/l",
    engine: "1.5L K-Series NeoDrive",
    color: "Metallic Silver",
    image: "/images/cars/rumion.jpg",
    tagline: "Dependable Toyota seven-seater designed for stress-free group rides",
    description:
      "Combining a crisp Innova-inspired front fascia with flexible seven-passenger ergonomics, the Toyota Rumion offers hassle-free dependability, strong AC performance, and smooth driving manners.",
    highlights: [
      "Smart split-folding rear passenger rows",
      "Cruise control & automatic headlamps",
      "Dual-tone wood finish cabin trim",
      "Balanced highway ride comfort",
    ],
    featuredRow: 3,
  },
  {
    id: "etios",
    slug: "toyota-etios",
    name: "Toyota Etios",
    shortName: "Etios",
    brand: "Toyota",
    modelYear: "2023",
    variant: "VX Sedan",
    category: "Sedan",
    categories: ["Sedan"],
    pricePerDay: DEMO_DAILY_PRICING_INR.etios,
    chauffeurPerDay: 600,
    seats: 5,
    fuelType: "Petrol / Diesel",
    transmission: "Manual",
    airConditioning: "Powerful Manual AC",
    luggageCapacity: "592 L (4 Large Suitcases)",
    mileage: "20.4 km/l",
    engine: "1.4L D-4D / 1.5L Petrol",
    color: "Classic Silver",
    image: "/images/cars/etios.jpg",
    tagline: "Spacious, rock-solid fleet sedan with cavernous luggage space",
    description:
      "Beloved by seasoned Indian travelers for its massive 592-liter boot, flat rear floor, and bulletproof dependability, the Toyota Etios handles airport luggage runs and full-day city charters effortlessly.",
    highlights: [
      "Huge 592 L trunk for heavy luggage",
      "Wide-opening doors & spacious rear bench",
      "Fast-cooling air conditioning for Indian summers",
      "Smooth, predictable suspension tuning",
    ],
    featuredRow: 3,
  },
];

export const HERO_CAR_SLUGS = [
  "baleno",
  "swift-dzire",
  "swift",
  "ertiga",
  "kia-carens",
  "innova-crysta",
  "innova-hycross",
  "brezza",
  "rumion",
  "etios",
];

export const FLEET_CATEGORIES: CarCategory[] = [
  "All",
  "Hatchback",
  "Sedan",
  "SUV",
  "MPV",
  "Premium",
];

export function formatINR(amount: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function getCarBySlug(slug: string): RentalCar | undefined {
  return RENTAL_CARS.find((car) => car.slug === slug);
}

export function getCarById(id: string): RentalCar | undefined {
  return RENTAL_CARS.find((car) => car.id === id);
}

// Static image paths pointing to our generated premium lookbook graphics
const endtSamuraiTee = "/src/assets/images/endt_samurai_tee_1784363677955.jpg";
const endtDragonTee = "/src/assets/images/endt_dragon_tee_1784363695119.jpg";
const endtWarriorTee = "/src/assets/images/endt_warrior_tee_1784363714863.jpg";
const luxuryStoreInterior = "/src/assets/images/luxury_store_interior_1784361673013.jpg";

export interface BusinessConfig {
  brandName: string;
  tagline: string;
  subTagline: string;
  logoText: string;
  logoSubtext: string;
  verified: boolean;
  description: string;
  mission: string;
  whatWeSell: string[];
  brandValues: Array<{ title: string; description: string }>;
  contact: {
    phone: string;
    whatsapp: string; // Full international format without '+' or spaces for WhatsApp direct API links
    email: string;
    website: string;
    address: string;
    mapsLink: string;
  };
  businessHours: {
    [key: string]: { open: string; close: string; closed: boolean };
  };
  socialLinks: {
    facebook?: string;
    instagram?: string;
    tiktok?: string;
    youtube?: string;
    pinterest?: string;
    linkedin?: string;
    twitter?: string;
    threads?: string;
    telegram?: string;
    snapchat?: string;
  };
  storeLinks: {
    shopNow: string;
    officialWebsite: string;
    shopify?: string;
    daraz?: string;
    amazon?: string;
    etsy?: string;
    customStore?: string;
  };
  gallery: Array<{
    url: string;
    title: string;
    category: string;
  }>;
  reviews: Array<{
    name: string;
    rating: number;
    text: string;
    date: string;
    avatarInitials: string;
  }>;
  faqs: Array<{
    question: string;
    answer: string;
  }>;
}

export const config: BusinessConfig = {
  brandName: "ENDT BRAND",
  tagline: "NEVER GIVE UP • Pure Minimalism • Premium Everyday Wear",
  subTagline: "Premium Clothing Brand • Made for Everyone",
  logoText: "E N D T",
  logoSubtext: "NEVER GIVE UP",
  verified: true,
  description: "ENDT is a premium modern lifestyle brand focused on outstanding heavyweight fabrics, minimal designs, and timeless cuts. We strike a fine balance between industrial-grade tailoring and accessible high fashion, celebrating the daily grind with raw luxury details.",
  mission: "To create comfortable, structurally supreme garments that empower confidence and inspire a 'Never Give Up' state of mind, built to last a lifetime.",
  whatWeSell: [
    "Signature Heavyweight Tees & Hoodies",
    "Premium Tailored Everyday Blazers",
    "Handcrafted Leather Daily Carry Series",
    "Minimalist Premium Denim & Tailored Chinos",
    "Limited Edition Capsule Drop Jackets"
  ],
  brandValues: [
    {
      title: "Unyielding Quality",
      description: "Utilizing 280+ GSM combed organic cottons and precision double-needle stitching to ensure maximum lifetime wear."
    },
    {
      title: "Sustainable Local Pride",
      description: "Ethically designed and premium-crafted in Dhaka, respecting artisan safety and paying progressive living wages."
    },
    {
      title: "Radical Minimalism",
      description: "Functional garments that command respect through structure, texture, and drapery rather than loud logos."
    }
  ],
  contact: {
    phone: "+880 1516-598730",
    whatsapp: "8801516598730",
    email: "info@endtbrand.com",
    website: "https://endt.wed2c.com/",
    address: "Dhaka, Bangladesh",
    mapsLink: "https://maps.google.com/?q=Dhaka+Bangladesh"
  },
  businessHours: {
    Monday: { open: "09:00 AM", close: "08:00 PM", closed: false },
    Tuesday: { open: "09:00 AM", close: "08:00 PM", closed: false },
    Wednesday: { open: "09:00 AM", close: "08:00 PM", closed: false },
    Thursday: { open: "09:00 AM", close: "08:00 PM", closed: false },
    Friday: { open: "09:00 AM", close: "09:00 PM", closed: false },
    Saturday: { open: "09:00 AM", close: "09:00 PM", closed: false },
    Sunday: { open: "10:00 AM", close: "08:00 PM", closed: false }
  },
  socialLinks: {
    instagram: "https://www.instagram.com/endt_bd/",
    facebook: "https://www.facebook.com/endtclothing",
    tiktok: "https://tiktok.com/@endt_bd",
    youtube: "https://youtube.com/@endt_bd",
    twitter: "https://x.com/endt_bd",
    telegram: "https://t.me/endt_bd"
  },
  storeLinks: {
    shopNow: "https://endt.wed2c.com/",
    officialWebsite: "https://endt.wed2c.com/",
    daraz: "https://daraz.com.bd/",
    shopify: "https://endt.wed2c.com/"
  },
  gallery: [
    {
      url: endtSamuraiTee,
      title: "ENDT Samurai Oversized Tee (Design 1)",
      category: "Streetwear"
    },
    {
      url: endtDragonTee,
      title: "ENDT Dragon & Katana Oversized Tee (Design 2)",
      category: "Streetwear"
    },
    {
      url: endtWarriorTee,
      title: "ENDT Dual Katana Warrior Oversized Tee (Design 3)",
      category: "Streetwear"
    }
  ],
  reviews: [
    {
      name: "Tahmid Rahman",
      rating: 5,
      text: "The fabric quality of ENDT clothing is outstanding! It feels heavy, luxurious, and breathes beautifully. Absolute value for money.",
      date: "Today",
      avatarInitials: "TR"
    },
    {
      name: "Nusrat Jahan",
      rating: 5,
      text: "Stunning minimalist approach. I love how comfortable the outerwear fits. The 'Never Give Up' tagline gives a profound vibe to the whole aesthetic.",
      date: "Yesterday",
      avatarInitials: "NJ"
    },
    {
      name: "Sajid Ahmed",
      rating: 5,
      text: "Flawless service. Hand-crafted details, soft collar fits, and ultra-premium delivery boxes. ENDT is changing the streetwear game.",
      date: "3 days ago",
      avatarInitials: "SA"
    }
  ],
  faqs: [
    {
      question: "Where are ENDT clothes made?",
      answer: "All our apparel is designed and proudly made in Bangladesh, utilizing premium heavy-knit organic cottons, sustainable fabrics, and expert local tailoring with international export standards."
    },
    {
      question: "Do you deliver across Bangladesh and worldwide?",
      answer: "Yes, we offer high-speed home delivery all over Bangladesh (24-48 hours inside Dhaka, 3-4 days nationwide) as well as DHL Express shipping worldwide."
    },
    {
      question: "Can I customize the sizing?",
      answer: "We offer complimentary alteration adjustments on our premium suits and jackets. Simply send us a message on WhatsApp or visit our physical atelier."
    }
  ]
};

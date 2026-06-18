import {
  PiBuildings,
  PiArmchair,
  PiHouse,
  PiCube,
  PiWrench,
  PiPaintBrush,
  PiLightbulb,
  PiCompass,
  PiPenNib,
  PiHammer,
  PiCheckCircle,
  PiTrophy,
  PiUsers,
  PiProjectorScreenChart,
  PiClock,
} from "react-icons/pi";

// ----------------------------------------------------
// BRAND INFORMATION
// ----------------------------------------------------
export const brandInfo = {
  name: "AARANYA",
  tagline: "Redefining Luxury Indian Living Spaces.",
  description: "Aaranya is an award-winning architecture and interior design studio dedicated to creating spaces that balance modern minimalism with profound Indian elegance. We believe in designing environments that inspire, elevate, and transform everyday living.",
  phone: "+91 98765 43210",
  email: "namaste@aaranyadesign.studio",
  address: "No. 7, Boat Club Road, Raja Annamalai Puram, Chennai, Tamil Nadu 600028",
  socials: {
    instagram: "#",
    pinterest: "#",
    linkedin: "#",
    behance: "#",
  }
};

// ----------------------------------------------------
// SERVICES
// ----------------------------------------------------
export const services = [
  {
    id: 1,
    title: "Residential Design",
    description: "Curated living spaces that reflect personal aesthetics while maintaining profound elegance and functional harmony.",
    icon: PiHouse,
  },
  {
    id: 2,
    title: "Commercial Spaces",
    description: "High-end corporate and hospitality environments designed to elevate brand identity and spatial experience.",
    icon: PiBuildings,
  },
  {
    id: 3,
    title: "Interior Styling",
    description: "Meticulous selection of textures, materials, and palettes to orchestrate a cohesive and luxurious atmosphere.",
    icon: PiPaintBrush,
  },
  {
    id: 4,
    title: "Furniture Consultation",
    description: "Bespoke sourcing and curation of premium furniture pieces to perfectly complement architectural volumes.",
    icon: PiArmchair,
  },
  {
    id: 5,
    title: "Space Planning",
    description: "Strategic layout optimization that enhances flow, maximizes natural light, and balances spatial proportions.",
    icon: PiCube,
  },
  {
    id: 6,
    title: "Luxury Renovation",
    description: "Comprehensive structural and aesthetic transformations handled with meticulous attention to detail.",
    icon: PiWrench,
  },
];

// ----------------------------------------------------
// PROCESS TIMELINE
// ----------------------------------------------------
export const processTimeline = [
  {
    id: 1,
    title: "Discovery",
    description: "Understanding your vision, lifestyle, and requirements through deep collaborative dialogue.",
    icon: PiCompass,
  },
  {
    id: 2,
    title: "Concept",
    description: "Developing the overarching narrative, mood boards, and spatial strategies.",
    icon: PiLightbulb,
  },
  {
    id: 3,
    title: "Design",
    description: "Detailed 3D visualizations, material selection, and precise technical drawings.",
    icon: PiPenNib,
  },
  {
    id: 4,
    title: "Execution",
    description: "Seamless project management, working with master artisans and contractors.",
    icon: PiHammer,
  },
  {
    id: 5,
    title: "Delivery",
    description: "Final styling and handover of a perfectly realized space.",
    icon: PiCheckCircle,
  },
];

// ----------------------------------------------------
// FEATURED PROJECTS
// ----------------------------------------------------
export const projects = [
  {
    id: 1,
    title: "The Malabar Penthouse",
    category: "Residential",
    location: "South Mumbai, MH",
    year: 2023,
    description: "A masterclass in modern Indian minimalism, blending raw textures with warm, ambient lighting to create a sanctuary of calm amidst the city.",
    image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80",
    images: [
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80"
    ],
    scope: ["Interior Design", "Custom Furniture", "Lighting Design"],
  },
  {
    id: 2,
    title: "Aaranya Corporate HQ",
    category: "Commercial",
    location: "Bengaluru, KA",
    year: 2024,
    description: "Redefining the executive workspace through fluid layouts, glass partitions, and bespoke teakwood paneling.",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80",
    images: [
      "https://images.unsplash.com/photo-1497366216548-37526070297c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1497366811353-6870744d04b2?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80",
    ],
    scope: ["Space Planning", "Interior Architecture", "Styling"],
  },
  {
    id: 3,
    title: "Banjara Hills Villa",
    category: "Residential",
    location: "Hyderabad, TS",
    year: 2022,
    description: "A heritage restoration project that introduces contemporary luxury while preserving classical South Indian architectural elements.",
    image: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80",
    images: [
      "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1618219908412-a29a1bb7b86e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80"
    ],
    scope: ["Renovation", "Furniture Selection", "Art Curation"],
  },
  {
    id: 4,
    title: "The Silk Route Boutique",
    category: "Retail",
    location: "Delhi, DL",
    year: 2023,
    description: "An experiential retail environment utilizing brass accents, soft curves, and monochromatic Rajasthan marble.",
    image: "https://images.unsplash.com/photo-1567401893414-76b7b1e5a7a5?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80",
    images: [
      "https://images.unsplash.com/photo-1567401893414-76b7b1e5a7a5?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80"
    ],
    scope: ["Interior Design", "Lighting Strategy"],
  },
  {
    id: 5,
    title: "Marina Bay Residence",
    category: "Residential",
    location: "Chennai, TN",
    year: 2024,
    description: "A coastal-inspired luxury aesthetic overlooking the Bay of Bengal, featuring custom millwork and smart home integration.",
    image: "https://images.unsplash.com/photo-1600607686527-6fb886090705?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80",
    images: [
      "https://images.unsplash.com/photo-1600607686527-6fb886090705?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80"
    ],
    scope: ["Interior Design", "Smart Home Integration"],
  }
];

// ----------------------------------------------------
// STATS / IMPACT
// ----------------------------------------------------
export const stats = [
  {
    id: 1,
    value: "120+",
    label: "Projects Completed",
    icon: PiProjectorScreenChart,
  },
  {
    id: 2,
    value: "15",
    label: "Years Experience",
    icon: PiClock,
  },
  {
    id: 3,
    value: "99%",
    label: "Client Satisfaction",
    icon: PiUsers,
  },
  {
    id: 4,
    value: "24",
    label: "Design Awards",
    icon: PiTrophy,
  },
];

// ----------------------------------------------------
// TESTIMONIALS
// ----------------------------------------------------
export const testimonials = [
  {
    id: 1,
    quote: "Aaranya didn't just design our home; they orchestrated a masterpiece of light and space. Their attention to detail is unparalleled.",
    author: "Aisha Patel",
    role: "Private Client",
  },
  {
    id: 2,
    quote: "Working with this studio elevated our corporate identity. The office environment they created is sophisticated, inspiring, and perfectly aligned with our brand.",
    author: "Vikram Singhania",
    role: "CEO, Vertex Holdings",
  },
  {
    id: 3,
    quote: "A flawless execution from concept to delivery. The team possesses a rare understanding of texture, proportion, and quiet Indian luxury.",
    author: "Meera Reddy",
    role: "Boutique Owner",
  }
];

// ----------------------------------------------------
// FAQS
// ----------------------------------------------------
export const faqs = [
  {
    id: 1,
    question: "What is your typical design process?",
    answer: "Our process is highly collaborative. It begins with a Discovery phase where we understand your vision. We then move into Concept development, detailed Design, Execution management, and final Delivery. We handle every detail to ensure a seamless experience.",
  },
  {
    id: 2,
    question: "Do you handle international projects?",
    answer: "Yes, we work with clients globally. While our studio is based in Chennai, our network of trusted artisans and contractors allows us to execute projects to our exact standards anywhere in the world.",
  },
  {
    id: 3,
    question: "How do you integrate sustainability into your luxury designs?",
    answer: "True luxury is sustainable. We prioritize ethically sourced Indian materials, energy-efficient lighting designs, and partner with craftsmen who employ environmentally conscious practices without compromising on aesthetic quality.",
  },
  {
    id: 4,
    question: "What is the timeline for a full residential renovation?",
    answer: "Timelines vary depending on scope and scale. A typical comprehensive residential project takes between 6 to 12 months from initial consultation to final handover.",
  }
];

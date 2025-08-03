import { YachtModel } from "@/models/yacht.model";

export const yachts: YachtModel[] = [
  {
    id: 1,
    name: "Ultimate Luxury Yacht",
    slug: "ultimate-luxury-yacht",
    description: "The Ultimate Luxury Yacht is a floating palace that redefines oceanic luxury. With sleek, contemporary interiors and expansive outdoor areas, this yacht is tailored for indulgence. Enjoy breathtaking panoramic views from the spacious deck, unwind in the plush lounges, or take advantage of the world-class entertainment facilities onboard. Every detail has been designed to provide the ultimate sailing experience, blending technology, comfort, and elegance seamlessly.",
    shore_desc: `Luxury yacht with premium amenities.
Spacious decks for relaxation.
Top-tier entertainment onboard.`,
    location: "Dubai Marina, UAE",
    lat: 25.09235297231921,
    lon: 55.14147986561593,
    
    images: [
      "Yatch1/1.jpg",
      "Yatch1/2.jpg",
      "Yatch1/3.jpg",
      "Yatch1/4.jpg",
      "Yatch1/5.jpg",
      "Yatch1/6.jpg",
      "Yatch1/7.jpg",
      "Yatch1/8.jpg",
      "Yatch1/9.jpg",
      "Yatch1/10.jpg",
      "Yatch1/11.jpg",
      "Yatch1/12.jpg",
      "Yatch1/13.jpg",
      "Yatch1/14.jpg",
      "Yatch1/15.jpg",
      "Yatch1/16.jpg",
    ],
    size: 50,
    max_guests: 7,
    price_per_day: 10000.0,
    rate:5,
    crew:2,
    length: "50ft",
    type_yacht: ["Luxury Yacht", "Sport Yacht", "Motor Yacht", "Catamaran", "Superyacht", "Classic Yacht", "Sailing Yacht", "Expedition Yacht", "Mega Yacht"],
    features_yacht: [
        "Expansive Deck", 
        "Shaded Flybridge", 
        "Luxury Lounge", 
        "Modern Kitchen", 
        "Spacious Cabins", 
        "Entertainment System", 
        "Ambient Lighting", 
        "Advanced Navigation", 
        "Outdoor Dining", 
        "VIP Suite"
    ],
    
    recreation_yacht: [
        "Jet Ski", 
        "Fishing Gear", 
        "Snorkeling Kit", 
        "Party Sound", 
        "BBQ Grill", 
        "Jacuzzi Spa", 
        "Paddleboards", 
        "Game Zone", 
        "Speed Boat", 
        "Movie Screen"
    ],
    
    attractions_yacht: ["Dubai Marina", "Creek Harbour","Palm Jumeirah","Dubai Harbour"],
  },
  {
    id: 2,
    name: "Virgo Luxury Cruiser",
    slug: "Virgo-Luxury-Cruiser",
    description: `The Virgo Luxury Cruiser is a meticulously designed yacht that offers an unparalleled experience on the seas. With its modern and sophisticated design, the yacht boasts spacious indoor and outdoor areas, featuring sumptuous seating, a fully-equipped kitchen, and an extravagant master suite.

Enjoy a private Jacuzzi with LED lighting, a panoramic rooftop deck with stunning views, and an elegant lounge with plush furnishings, ideal for unwinding. The yacht’s sleek contemporary décor, wooden paneling, and ambient lighting create a warm and inviting atmosphere for guests.

Whether you wish to cruise along the scenic coastline, host a lavish event, or indulge in a serene getaway, the Virgo Luxury Cruiser ensures a first-class experience with exceptional service.`,
    shore_desc: "A 90ft luxury yacht featuring a Jacuzzi, rooftop deck, and elegant interiors, perfect for private events and serene getaways.",
    location: "Miami Beach, Florida",
    lat: 25.084707827055542,
    lon: 55.14784463956539,
    rate:4.8,
    crew:4,
    images: [
      "/Yatch2/1.jpg",
      "/Yatch2/2.jpg",
      "/Yatch2/3.jpg",
      "/Yatch2/4.jpg",
      "/Yatch2/5.jpg",
      "/Yatch2/6.jpg",
      "/Yatch2/7.jpg",
      "/Yatch2/8.jpg",
      "/Yatch2/9.jpg",
      "/Yatch2/10.jpg",
      "/Yatch2/11.jpg",
    ],
    size: 80,
    max_guests: 25,
    price_per_day: 65000.0,
    length: "80ft",
    type_yacht: ["Luxury Yacht", "Motor Yacht", "Catamaran"],
    attractions_yacht: ["Palm Jumeirah", "Dubai Marina"],
    features_yacht: [
        "Spacious Rooftop Deck",
        "Luxury Jacuzzi with LED Lighting",
        "Elegant Indoor Lounge",
        "Fully Equipped Kitchen & Bar",
        "Private Master Suite",
        "High-End Sound System",
        "Custom Ambient Lighting",
        "Modern Navigation & Safety Systems",
        "Plush Seating Areas",
        "Panoramic Ocean Views"
      ],      
      recreation_yacht: [
        "Onboard Jacuzzi Experience",
        "Sunbathing & Lounging Areas",
        "Private Dining & Gourmet Catering",
        "Luxury Sunset Cruises",
        "Live DJ & Entertainment System",
        "Fishing Equipment",
        "Water Sports & Swimming Access",
        "Photography & Scenic Viewing",
        "Corporate & Private Events Hosting",
        "Island Hopping & Coastal Exploration"
      ]
      
  },
  {
    id: 3,
    name: "Azure Majesty",
    slug: "azure-majesty",
    rate:4.5,
    description: `The Azure Majesty is a sophisticated luxury yacht designed for those seeking comfort, elegance, and top-tier amenities. Its expansive sun deck, contemporary lounge spaces, and state-of-the-art interiors provide the ultimate yachting experience. The fully equipped kitchen, stylishly designed bedrooms, and spacious entertainment areas make it ideal for private charters, celebrations, or a relaxing getaway.

With breathtaking 360° ocean views, plush outdoor seating, and an inviting open-air flybridge, this yacht offers an unforgettable cruising experience. Whether you wish to host a private gathering, enjoy a sunset cruise, or embark on a scenic adventure, the Azure Majesty delivers unparalleled luxury on the water.`,
    shore_desc: "A sleek and modern luxury yacht with spacious decks, panoramic lounges, and premium amenities, perfect for cruising.",
    location: "Santorini, Greece",
    lat: 25.11320726943863,
    lon: 55.13437891164361,
    crew:3,
    images: [
    "/Yatch3/1.jpg",
    "/Yatch3/2.jpg",
    "/Yatch3/3.jpg",
    "/Yatch3/4.jpg",
    "/Yatch3/5.jpg",
    "/Yatch3/6.jpg",
    "/Yatch3/7.jpg",
    "/Yatch3/8.jpg",
    "/Yatch3/9.jpg",
    "/Yatch3/10.jpg",
    "/Yatch3/11.jpg",
    "/Yatch3/12.jpg",
    "/Yatch3/13.jpg",
    "/Yatch3/14.jpg",
    ],
    size: 70,
    max_guests: 20,
    price_per_day: 30000.0,
    length: "70ft",
    type_yacht: ["Luxury Yacht", "Motor Yacht", "Catamaran"],
    attractions_yacht: ["Palm Jumeirah", "Creek Harbour"],
    features_yacht: [
        "Spacious Sun Deck with Panoramic Views",
        "Elegant Flybridge with Shaded Seating",
        "Luxury Indoor & Outdoor Lounge Areas",
        "Fully Equipped Modern Kitchen",
        "Premium Cabins with High-End Finishes",
        "State-of-the-Art Entertainment System",
        "LED Ambient Lighting Throughout",
        "High-Tech Navigation & Safety Features",
        "Comfortable Outdoor Dining Space",
        "Plush Sunbathing & Relaxation Areas"
      ],
      
      recreation_yacht: [
        "Sunset & Sightseeing Cruises",
        "Private Celebrations & Events",
        "Fine Dining & Private Catering",
        "Relaxing Sunbathing Areas",
        "Luxury Lounging & Cocktail Hours",
        "Photography & Scenic Viewing",
        "Music & DJ Entertainment",
        "Corporate Gatherings & Meetings",
        "Island Hopping Adventures",
        "Water Sports & Swimming Access"
      ],
  },

  {
    id: 4,
    name: "Ocean Serenity",
    slug: "ocean-serenity",
    description: `Ocean Serenity is a perfect blend of sophistication and comfort. Featuring luxurious wooden interiors, spacious lounges, and well-appointed cabins, it is designed for both relaxation and entertainment. The open deck provides breathtaking sea views, while the cozy bedrooms ensure a restful experience. Ideal for cruising in ultimate style.`,
    shore_desc: `Elegant yacht with luxurious interiors,
Modern amenities for ultimate comfort,
A seamless blend of style and sophistication.`,
    location: "Santorini, Greece",
    lat: 25.205489304795922,
    lon: 55.343036853972336,
    rate:4.7,
    crew:2,
    images: [
      "/Yatch4/1.jpeg",
      "/Yatch4/2.jpeg",
      "/Yatch4/3.jpg",
      "/Yatch4/4.jpg",
      "/Yatch4/5.jpg",
      "/Yatch4/6.jpg",
      "/Yatch4/7.jpeg",
      "/Yatch4/8.jpg",
      "/Yatch4/9.jpeg",
      "/Yatch4/10.jpg",
      "/Yatch4/11.jpg",
      "/Yatch4/12.jpeg",
      "/Yatch4/13.jpeg",
    ],
    size: 55,
    max_guests: 15,
    price_per_day: 15000.0,
    length: "55ft",
    type_yacht: ["Luxury Yacht"],
    attractions_yacht: ["Dubai Marina", "Creek Harbour"],
    features_yacht: [
        "Premium Wooden Interiors",
        "Spacious Lounge & Seating Area",
        "Fully Equipped Kitchen",
        "Cozy Master & Twin Bedrooms",
        "Expansive Deck Space",
        "Elegant Dining Setup",
        "Smooth Cruising Performance"
    ],
    
    recreation_yacht: [
        "Sunbathing Area",
        "Open-Air Dining",
        "Comfortable Seating with Panoramic Views",
        "Entertainment System",
        "Relaxing Lounge Area"
    ],
    
  },

  {
    id: 5,
    name: "Elite Ocean 780",
    slug: "elite-ocean-780",
    description: `The Elite Ocean 780 is the epitome of sophistication and comfort on the water. Designed for those who seek luxury and adventure, 
this yacht features expansive decks, opulent cabins, and state-of-the-art entertainment. Its elegant flybridge, sun-kissed lounging areas, 
and fully equipped kitchen offer an unparalleled yachting experience. With high-tech navigation, a premium sound system, and water sports 
equipment, the Elite Ocean 780 is perfect for family gatherings, corporate events, or a relaxing escape at sea.`,
    shore_desc: "A luxurious yacht with elegant interiors, spacious decks, and premium amenities for an unforgettable experience.",
    location: "Santorini, Greece",
    lat: 25.108773381199683,
    lon: 55.138661025345215,
    rate:4.8,
    crew:4,
    images: [
      "/Yatch5/1.jpeg",
      "/Yatch5/2.png",
      "/Yatch5/3.png",
      "/Yatch5/4.png",
      "/Yatch5/5.png",
      "/Yatch5/6.png",
      "/Yatch5/7.png",

    ],
    size: 80,
    max_guests: 20,
    price_per_day: 50000.0,
    length: "80ft",
    type_yacht: ["Luxury Yacht",
    "Sport Yacht",
    "Motor Yacht",
    "Catamaran",],
    attractions_yacht: ["Dubai Marina", "Creek Harbour","Palm Jumeirah"],
    
        features_yacht: [
          "Expansive sun deck",
          "Shaded flybridge seating",
          "Luxury indoor lounge",
          "Modern equipped kitchen",
          "Spacious premium cabins",
          "High-end entertainment",
          "LED ambient lighting",
          "Advanced navigation tech",
          "Outdoor dining area",
          "Exclusive VIP suite"
        ],
        
        recreation_yacht: [
          "Jet ski rides",
          "Fishing gear setup",
          "Snorkeling equipment",
          "Premium sound system",
          "BBQ dining setup",
          "Jacuzzi sunbathing area",
          "Paddleboards kayaks available",
          "Indoor game zone",
          "High-speed tender",
          "Outdoor movie screen"
        ]
      
      
    

    
    
  },

  {
    id: 6,
    name: "Saffuriya Luxury Yacht",
    slug: "saffuriya-luxury-yacht",
    description: `he Saffuriya is a masterpiece of modern yacht design, blending sophisticated elegance with advanced technology to provide an unforgettable luxury experience. Whether you're hosting a lavish event, enjoying a family getaway, or seeking a serene escape on the water, this yacht delivers excellence at every turn. With expansive outdoor decks, plush interiors, and state-of-the-art entertainment, the Saffuriya ensures an exceptional voyage.`,
    shore_desc: "Experience the ultimate in luxury and comfort aboard the Saffuriya, a high-end yacht designed for opulent sea adventures.",
    location: "Santorini, Greece",
    lat: 25.20978705327717,
    lon: 55.34449794063263,
    rate:4.9,
    crew:8,
    images: [
      "/Yatch6/1.jpg",
      "/Yatch6/2.jpg",
      "/Yatch6/3.jpg",
      "/Yatch6/4.jpg",
      "/Yatch6/5.jpg",
      "/Yatch6/6.jpg",
      "/Yatch6/7.jpg",
      "/Yatch6/8.jpg",
      "/Yatch6/9.jpg",
      "/Yatch6/10.jpg",
      "/Yatch6/11.jpg",
      "/Yatch6/12.jpg",
    ],
    size: 120,
    max_guests: 40,
    price_per_day: 150000.0,
    length: "120ft",
    type_yacht: ["Luxury Yacht",
    "Sport Yacht",
    "Motor Yacht",
    "Catamaran",],
    attractions_yacht: ["Dubai Marina", "Creek Harbour","Palm Jumeirah"],
    "features_yacht": [
    "Spacious flybridge lounge",
    "Panoramic sky deck",
    "Elegant indoor saloon",
    "Luxury dining area",
    "Modern gourmet kitchen",
    "Master ocean suite",
    "Spacious guest cabins",
    "Advanced safety systems",
    "High-tech entertainment",
    "Outdoor dining space"
  ],
  "recreation_yacht": [
    "Jet ski rides",
    "Snorkeling gear",
    "Fishing equipment",
    "Floating water mat",
    "Sun deck lounge",
    "Inflatable water toys",
    "Luxury jacuzzi spa",
    "Music party setup"
  ],
    

    
    
  },
];

/**
 * Soundarya Ladies Beauty Parlour
 * Centralized editable content configuration.
 * Edit brand info, services, packages, stylists, testimonials, and FAQs here.
 */
window.SALON_DATA = {
  brand: {
    name: "Soundarya",
    subtitle: "Ladies Beauty Parlour",
    fullName: "Soundarya Ladies Beauty Parlour",
    tagline: "Where Every Woman Feels Beautiful",
    currency: "₹",
    phoneDisplay: "+91 98300 00000",
    phoneHref: "+919830000000",
    whatsappNumber: "919830000000",
    email: "hello@soundaryaparlour.in",
    instagramHandle: "@soundarya.parlour",
    addressLine1: "42 Park Street, 2nd Floor",
    addressLine2: "Kolkata — 700016",
    landmark: "Near Park Street Metro · Private Women's Entrance",
    announcement:
      "Open Tuesday – Sunday · 10:00 AM – 8:00 PM  ·  Complimentary Tea  ·  15% Off Your First Visit",
    hours: [
      { days: "Tuesday – Friday", time: "10:00 AM – 8:00 PM" },
      { days: "Saturday – Sunday", time: "9:30 AM – 8:30 PM" },
      { days: "Monday", time: "Closed" }
    ]
  },

  categories: [
    {
      id: "nails",
      name: "Nails & Nail Art",
      shortName: "Nails",
      image: "assets/images/service-nails.jpg",
      blurb: "Classic manicures, gel polish, extensions, and beautiful nail art."
    },
    {
      id: "pedicure",
      name: "Pedicure & Foot Care",
      shortName: "Pedicure",
      image: "assets/images/service-pedicure.jpg",
      blurb: "Relaxing foot soaks, scrub, callus care, and polish finish."
    },
    {
      id: "hair",
      name: "Hair Cut, Color & Spa",
      shortName: "Hair",
      image: "assets/images/service-hair.jpg",
      blurb: "Cuts, blowouts, color, keratin treatment, and hair spa rituals."
    },
    {
      id: "facials",
      name: "Facials & Skin Care",
      shortName: "Skin",
      image: "assets/images/service-facial.jpg",
      blurb: "Glow facials, de-tan treatments, and skin care for every budget."
    },
    {
      id: "brows",
      name: "Brows, Threading & Waxing",
      shortName: "Brows & Waxing",
      image: "assets/images/service-brows-makeup.jpg",
      blurb: "Eyebrow shaping, threading, and gentle waxing services."
    },
    {
      id: "makeup",
      name: "Bridal & Party Makeup",
      shortName: "Makeup",
      image: "assets/images/gallery-3.jpg",
      blurb: "Bridal makeup, party looks, and saree draping done right."
    }
  ],

  services: [
    // NAILS
    {
      id: "nail-classic-mani",
      category: "nails",
      name: "Classic Manicure",
      price: 499,
      duration: 35,
      badge: "",
      description: "Nail shaping, cuticle care, hand massage, and polish."
    },
    {
      id: "nail-gel-mani",
      category: "nails",
      name: "Gel Manicure",
      price: 899,
      duration: 50,
      badge: "Popular",
      description: "Long-lasting gel polish with mirror shine, lasts 3+ weeks."
    },
    {
      id: "nail-biab",
      category: "nails",
      name: "BIAB Builder Gel Overlay",
      price: 1299,
      duration: 70,
      badge: "Signature",
      description: "Strengthens natural nails, perfect for nail growth."
    },
    {
      id: "nail-extensions",
      category: "nails",
      name: "Gel/Acrylic Extensions",
      price: 1799,
      duration: 90,
      badge: "",
      description: "Custom length and shape in almond, coffin, or square."
    },
    {
      id: "nail-art-chrome",
      category: "nails",
      name: "Nail Art & Chrome Finish",
      price: 399,
      duration: 20,
      badge: "",
      description: "Chrome, micro-French, gold leaf, or minimalist designs."
    },
    {
      id: "nail-removal",
      category: "nails",
      name: "Gentle Gel Removal",
      price: 299,
      duration: 25,
      badge: "",
      description: "Safe removal with nail strengthening treatment."
    },

    // PEDICURE
    {
      id: "pedi-classic",
      category: "pedicure",
      name: "Classic Spa Pedicure",
      price: 699,
      duration: 40,
      badge: "",
      description: "Warm soak, scrub, cuticle care, and polish."
    },
    {
      id: "pedi-rose-milk",
      category: "pedicure",
      name: "Rose & Milk Luxury Pedicure",
      price: 1299,
      duration: 60,
      badge: "Signature",
      description: "Rose petal soak, exfoliation, mask, and foot massage."
    },
    {
      id: "pedi-gel",
      category: "pedicure",
      name: "Gel Polish Pedicure",
      price: 1399,
      duration: 65,
      badge: "Popular",
      description: "Spa pedicure with LED gel polish that lasts 4-5 weeks."
    },
    {
      id: "pedi-paraffin",
      category: "pedicure",
      name: "Paraffin Wax Treatment",
      price: 1499,
      duration: 70,
      badge: "",
      description: "Deep hydration for dry heels and cracked skin."
    },

    // HAIR
    {
      id: "hair-cut-blowout",
      category: "hair",
      name: "Women's Cut & Blowout",
      price: 999,
      duration: 50,
      badge: "Popular",
      description: "Consultation, precision cut, and bouncy blow-dry style."
    },
    {
      id: "hair-silk-blowout",
      category: "hair",
      name: "Wash & Silk Blowout",
      price: 599,
      duration: 40,
      badge: "",
      description: "Cleansing, moisture mask, and smooth blowout style."
    },
    {
      id: "hair-balayage",
      category: "hair",
      name: "Balayage & Gloss Color",
      price: 3999,
      duration: 150,
      badge: "Signature",
      description: "Natural sun-kissed highlights tailored to your tone."
    },
    {
      id: "hair-global-color",
      category: "hair",
      name: "Global Hair Color",
      price: 2499,
      duration: 100,
      badge: "",
      description: "Rich, even color from root to tip with gentle formulas."
    },
    {
      id: "hair-keratin",
      category: "hair",
      name: "Keratin Smoothing Treatment",
      price: 3499,
      duration: 140,
      badge: "Popular",
      description: "Frizz-free, silky smooth hair for up to 4 months."
    },
    {
      id: "hair-moroccan-spa",
      category: "hair",
      name: "Hair Spa Treatment",
      price: 1199,
      duration: 50,
      badge: "",
      description: "Nourishing oil infusion, steam, and scalp massage."
    },

    // FACIALS & SKIN
    {
      id: "skin-hydra-glow",
      category: "facials",
      name: "Hydra-Glow Facial",
      price: 1999,
      duration: 60,
      badge: "Popular",
      description: "Deep cleansing, exfoliation, extraction, and hydration."
    },
    {
      id: "skin-gua-sha",
      category: "facials",
      name: "Gua Sha Facial Lift",
      price: 1799,
      duration: 65,
      badge: "Signature",
      description: "Lymphatic drainage massage for glowing, lifted skin."
    },
    {
      id: "skin-detan",
      category: "facials",
      name: "De-Tan & Brightening Facial",
      price: 899,
      duration: 40,
      badge: "",
      description: "Revives dull, sun-tired skin with brightening formula."
    },
    {
      id: "skin-cleanup",
      category: "facials",
      name: "Express Clean-Up",
      price: 699,
      duration: 35,
      badge: "",
      description: "Steam, extraction, mask, and SPF for clear skin."
    },
    {
      id: "skin-body-polish",
      category: "facials",
      name: "Body Polishing & Scrub",
      price: 2299,
      duration: 75,
      badge: "",
      description: "Full body exfoliation and moisturizing treatment."
    },

    // BROWS, THREADING & WAXING
    {
      id: "brow-lamination",
      category: "brows",
      name: "Brow Lamination & Tint",
      price: 1099,
      duration: 40,
      badge: "Popular",
      description: "Fuller, brushed-up brows with custom tint and shape."
    },
    {
      id: "lash-lift",
      category: "brows",
      name: "Lash Lift & Tint",
      price: 1299,
      duration: 50,
      badge: "Signature",
      description: "Curl and darken natural lashes for 6-8 weeks."
    },
    {
      id: "brow-threading",
      category: "brows",
      name: "Eyebrow Threading",
      price: 149,
      duration: 12,
      badge: "",
      description: "Precise eyebrow shaping with cooling aloe gel."
    },
    {
      id: "wax-rica-arms-legs",
      category: "brows",
      name: "Rica Wax — Arms & Legs",
      price: 999,
      duration: 45,
      badge: "Popular",
      description: "Gentle Rica wax for smooth, comfortable hair removal."
    },
    {
      id: "wax-full-body",
      category: "brows",
      name: "Full Body Rica Wax",
      price: 1799,
      duration: 75,
      badge: "",
      description: "Head-to-toe waxing in a private warm suite."
    },

    // MAKEUP & BRIDAL
    {
      id: "makeup-soft-glam",
      category: "makeup",
      name: "Party Soft-Glam Makeup",
      price: 3499,
      duration: 75,
      badge: "Popular",
      description: "Luminous HD complexion with styled waves or sleek bun."
    },
    {
      id: "makeup-bridal",
      category: "makeup",
      name: "Bridal Makeup Package",
      price: 12500,
      duration: 150,
      badge: "Signature",
      description: "Complete bridal look with hair, draping, and touch-up kit."
    },
    {
      id: "makeup-engagement",
      category: "makeup",
      name: "Engagement / Reception Look",
      price: 7500,
      duration: 120,
      badge: "",
      description: "Camera-ready editorial glamour with hair styling."
    },
    {
      id: "makeup-draping",
      category: "makeup",
      name: "Saree Draping & Hair Styling",
      price: 899,
      duration: 30,
      badge: "",
      description: "Sculpted pleating, secure pinning, and floral finishing."
    }
  ],

  packages: [
    {
      id: "pkg-manipedi",
      tag: "Most Popular · Save 15%",
      name: "The Mani-Pedi Reset",
      price: 1799,
      originalPrice: 2098,
      duration: 100,
      includes: [
        "Gel Manicure",
        "Rose & Milk Luxury Pedicure",
        "Complimentary Rose Cuticle Oil",
        "Tea & Refreshments"
      ],
      serviceIds: ["nail-gel-mani", "pedi-rose-milk"]
    },
    {
      id: "pkg-weekend-glow",
      tag: "Essential Glow · Save 18%",
      name: "The Weekend Glow Edit",
      price: 2399,
      originalPrice: 2897,
      duration: 110,
      includes: [
        "Hydra-Glow Facial",
        "Wash & Silk Blowout",
        "Eyebrow Threading",
        "Complimentary Under-Eye Patches"
      ],
      serviceIds: ["skin-hydra-glow", "hair-silk-blowout", "brow-threading"]
    },
    {
      id: "pkg-prebridal",
      tag: "Luxury Bridal · Save 20%",
      name: "The Pre-Bridal Sanctuary",
      price: 6499,
      originalPrice: 8097,
      duration: 240,
      includes: [
        "Body Polishing & Scrub",
        "Gua Sha Facial Lift",
        "Gel Extensions + Gel Pedicure",
        "Hair Spa & Bridal Consultation"
      ],
      serviceIds: ["skin-body-polish", "skin-gua-sha", "nail-extensions", "pedi-gel"]
    }
  ],

  stylists: [
    {
      id: "moumita",
      name: "Moumita Kundu",
      role: "Founder & Owner",
      experience: "12+ Years",
      specialty: "Precision Cuts, Balayage & Bridal Direction",
      image: "assets/images/stylist-1.jpg",
      quote: "True beauty never feels rushed—every appointment should feel like a deep breath."
    },
    {
      id: "rhea",
      name: "Rhea Kapoor",
      role: "Lead Nail Artist",
      experience: "7+ Years",
      specialty: "Gel Manicures, Extensions & Nail Art",
      image: "assets/images/stylist-2.jpg",
      quote: "Clean cuticle artistry and whisper-thin structure make nails look effortlessly expensive."
    },
    {
      id: "ananya",
      name: "Ananya Das",
      role: "Senior Esthetician & Spa Lead",
      experience: "9+ Years",
      specialty: "Hydra Facials, Gua Sha & Luxury Pedicures",
      image: "assets/images/stylist-3.jpg",
      quote: "Healthy, calm skin and soft, cared-for feet are the quiet luxuries you carry every day."
    },
    {
      id: "meera",
      name: "Meera Nair",
      role: "Bridal Makeup & Brow Artist",
      experience: "8+ Years",
      specialty: "Airbrush Soft-Glam, Brow Lamination & Lash Lifts",
      image: "assets/images/stylist-4.jpg",
      quote: "Makeup should reveal your radiance, never mask the woman underneath."
    }
  ],

  lookbook: [
    {
      src: "assets/images/gallery-1.jpg",
      title: "Crimson Silk Gel Manicure",
      category: "Nail Art"
    },
    {
      src: "assets/images/service-pedicure.jpg",
      title: "Rose & Milk Brass-Bowl Pedicure",
      category: "Foot Care"
    },
    {
      src: "assets/images/gallery-3.jpg",
      title: "Soft-Glam Bridal Prep",
      category: "Bridal"
    },
    {
      src: "assets/images/gallery-2.jpg",
      title: "Botanical Elixir Spa Rituals",
      category: "Skin & Spa"
    },
    {
      src: "assets/images/gallery-4.jpg",
      title: "Milky Blush Minimalist Nail Art",
      category: "Nail Art"
    },
    {
      src: "assets/images/service-hair.jpg",
      title: "Glossy Silk Round-Brush Blowout",
      category: "Hair"
    }
  ],

  testimonials: [
    {
      quote: "My gel manicure lasted over three weeks without a single chip, and the rose-milk pedicure felt like a mini vacation. Easily the cleanest, calmest salon in town.",
      author: "Priyanka Chatterjee",
      service: "Gel Manicure & Rose Pedicure",
      rating: 5
    },
    {
      quote: "I walked in nervous about balayage and walked out obsessed. Moumita listened so carefully to what suits my skin tone, and every tool came straight out of a sealed sterile pouch.",
      author: "Devika Malhotra",
      service: "Balayage & Silk Blowout",
      rating: 5
    },
    {
      quote: "Booked the Pre-Bridal Sanctuary before my wedding—from the gua sha facial glow to the lash lift, the entire team made me feel pampered like family.",
      author: "Shreya Bose",
      service: "Pre-Bridal Sanctuary",
      rating: 5
    }
  ],

  faqs: [
    {
      question: "How do you maintain hygiene for manicure and pedicure instruments?",
      answer: "Every stainless-steel tool is ultrasonically cleansed and medical-grade autoclave sterilized, then sealed in an individual sterile pouch opened right in front of you. Files, buffers, and waxing cartridges are strictly single-use."
    },
    {
      question: "How long do gel manicures and nail extensions last?",
      answer: "Our gel manicures and BIAB overlays typically last 3 to 4 weeks without lifting or dullness. Soft-gel and acrylic extensions last 3 to 5 weeks with an optional infill around week 3."
    },
    {
      question: "Is this an exclusively women-only salon?",
      answer: "Yes. Every suite—including our hair lounge, nail & pedicure sanctuary, facial rooms, and waxing cabins—is designed as a comfortable, private space exclusively for women, staffed by trained female specialists."
    },
    {
      question: "Do I need an appointment or do you accept walk-ins?",
      answer: "We welcome walk-ins whenever chairs are open, especially on weekday mornings. However, we recommend booking online or via WhatsApp—particularly for weekends, nail extensions, and facials."
    },
    {
      question: "Can I book a bridal trial or custom pre-bridal package?",
      answer: "Absolutely. We tailor pre-bridal timelines 2 to 6 weeks ahead of your wedding, combining hair spa, nail extensions, body polishing, and glowing facials. Simply note 'Bridal Inquiry' in our booking form or call us for a complimentary consultation."
    },
    {
      question: "What is your rescheduling or cancellation policy?",
      answer: "Plans change! We kindly ask for at least 4 hours' notice to reschedule or cancel your slot so another guest can enjoy that time. There are no rescheduling fees for regular appointments."
    }
  ]
};
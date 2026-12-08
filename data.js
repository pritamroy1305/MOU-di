/**
 * MOU — Women's Beauty & Nail Atelier
 * Centralized editable content configuration.
 * Edit brand info, currency, hours, services, packages, stylists, testimonials, and FAQs here.
 */
window.SALON_DATA = {
  brand: {
    name: "MOU",
    subtitle: "BEAUTY & NAIL ATELIER",
    fullName: "MOU Beauty & Nail Atelier",
    tagline: "Always Make Room for a Little Beauty in Your Life",
    currency: "₹",
    phoneDisplay: "+91 98300 00000",
    phoneHref: "+919830000000",
    whatsappNumber: "919830000000",
    email: "hello@mouatelier.in",
    instagramHandle: "@mou.atelier",
    addressLine1: "42 Park Mansion, 2nd Floor",
    addressLine2: "South Avenue, Kolkata — 700029",
    landmark: "Opposite Botanical Courtyard · Valet & Private Women's Entrance",
    announcement:
      "Open Tuesday – Sunday, 10:00 AM – 8:00 PM  ·  Complimentary Artisanal Tea  ·  15% Off Your First Visit",
    hours: [
      { days: "Tuesday – Friday", time: "10:00 AM – 8:00 PM" },
      { days: "Saturday – Sunday", time: "9:30 AM – 8:30 PM" },
      { days: "Monday", time: "Closed (Private Bridal Bookings Only)" }
    ]
  },

  categories: [
    {
      id: "nails",
      name: "Nails & Gel Art",
      shortName: "Nails",
      eyebrow: "01 · NAIL BAR",
      image: "assets/images/service-nails.jpg",
      blurb: "Russian cuticle work, BIAB builder overlays, glossy gel extensions, and minimalist nail artistry."
    },
    {
      id: "pedicure",
      name: "Spa Pedicure & Foot Care",
      shortName: "Pedicure",
      eyebrow: "02 · FOOT SANCTUARY",
      image: "assets/images/service-pedicure.jpg",
      blurb: "Botanical rose-milk soaks, gentle heel resurfacing, warm paraffin therapy, and long-wear polish."
    },
    {
      id: "hair",
      name: "Hair Styling, Color & Spa",
      shortName: "Hair",
      eyebrow: "03 · HAIR STUDIO",
      image: "assets/images/service-hair.jpg",
      blurb: "Tailored women's cuts, bouncy silk blowouts, sun-kissed balayage, keratin smoothing, and scalp rituals."
    },
    {
      id: "facials",
      name: "Facials & Skin Rituals",
      shortName: "Facials & Skin",
      eyebrow: "04 · SKIN SUITE",
      image: "assets/images/service-facial.jpg",
      blurb: "Hydra-glow infusions, rose-quartz lymphatic sculpting, de-tan brightening, and calm barrier therapy."
    },
    {
      id: "brows",
      name: "Brows, Lashes & Waxing",
      shortName: "Brows & Waxing",
      eyebrow: "05 · FINISHING TOUCHES",
      image: "assets/images/service-brows-makeup.jpg",
      blurb: "Feathery brow lamination, keratin lash lifts, precision threading, and ultra-gentle Italian Rica waxing."
    },
    {
      id: "makeup",
      name: "Bridal & Occasion Makeup",
      shortName: "Makeup & Bridal",
      eyebrow: "06 · ATELIER GLAM",
      image: "assets/images/gallery-3.jpg",
      blurb: "Soft-glam HD and airbrush makeup, romantic updos, saree draping, and bespoke pre-bridal glow suites."
    }
  ],

  services: [
    // NAILS
    {
      id: "nail-classic-mani",
      category: "nails",
      name: "Classic Botanical Manicure",
      price: 699,
      duration: 40,
      badge: "",
      description: "Nail shaping, warm aromatic soak, gentle cuticle tidy, rose-oil hand massage, and breathable lacquer."
    },
    {
      id: "nail-gel-mani",
      category: "nails",
      name: "Signature Russian Gel Manicure",
      price: 1199,
      duration: 60,
      badge: "Popular",
      description: "Precision dry cuticle work, structured sheer or color gel polish with 3-week mirror-shine longevity."
    },
    {
      id: "nail-biab",
      category: "nails",
      name: "BIAB Builder Gel Overlay",
      price: 1599,
      duration: 75,
      badge: "Signature",
      description: "Strengthening soak-off builder gel overlay to grow natural nails flawlessly without breakage."
    },
    {
      id: "nail-extensions",
      category: "nails",
      name: "Soft-Gel / Acrylic Extensions",
      price: 2199,
      duration: 105,
      badge: "Popular",
      description: "Custom sculpted length and almond, coffin, or square shape finished with gel color of your choice."
    },
    {
      id: "nail-art-chrome",
      category: "nails",
      name: "Glazed Chrome / Micro-French Art",
      price: 499,
      duration: 25,
      badge: "",
      description: "Add-on minimalist pearl chrome, delicate gold leaf, cat-eye velvet shimmer, or micro-French tips."
    },
    {
      id: "nail-removal",
      category: "nails",
      name: "Gentle Gel Removal & Keratin Shield",
      price: 449,
      duration: 30,
      badge: "",
      description: "Damage-free steam/soak removal followed by nail buffing and nourishing peptide cuticle serum."
    },

    // PEDICURE
    {
      id: "pedi-classic",
      category: "pedicure",
      name: "Classic Clean Spa Pedicure",
      price: 899,
      duration: 45,
      badge: "",
      description: "Warm herbal soak, cuticle care, nail grooming, heel buffing, botanical scrub, and polish finish."
    },
    {
      id: "pedi-rose-milk",
      category: "pedicure",
      name: "MOU Rose & Milk Luxury Pedicure",
      price: 1599,
      duration: 70,
      badge: "Signature",
      description: "Fresh rose-petal milk soak, pink salt exfoliation, callus smoothing, clay mask, hot-towel wrap, and 15-min foot reflexology."
    },
    {
      id: "pedi-gel",
      category: "pedicure",
      name: "Gel Polish Spa Pedicure",
      price: 1799,
      duration: 75,
      badge: "Popular",
      description: "Full restorative spa pedicure paired with chip-free, instant-dry LED gel color that lasts up to 5 weeks."
    },
    {
      id: "pedi-paraffin",
      category: "pedicure",
      name: "Warm Paraffin & Heel Repair Ritual",
      price: 1899,
      duration: 80,
      badge: "",
      description: "Deep thermal peach-paraffin dip designed to intensely hydrate dry soles and soften cracked heels."
    },

    // HAIR
    {
      id: "hair-cut-blowout",
      category: "hair",
      name: "Signature Women's Cut & Blowout",
      price: 1299,
      duration: 60,
      badge: "Popular",
      description: "Personal consultation, cleansing scalp massage, precision layered or blunt cut, and bouncy salon finish."
    },
    {
      id: "hair-silk-blowout",
      category: "hair",
      name: "Luminous Wash & Silk Blowout",
      price: 799,
      duration: 45,
      badge: "",
      description: "Detox wash, moisture mask, heat-protected smooth volume blowout or effortless Parisian soft waves."
    },
    {
      id: "hair-balayage",
      category: "hair",
      name: "Bespoke Balayage & Gloss Toner",
      price: 5499,
      duration: 180,
      badge: "Signature",
      description: "Hand-painted sun-kissed dimension tailored to your skin tone, complete with Olaplex bond protection and gloss."
    },
    {
      id: "hair-global-color",
      category: "hair",
      name: "Ammonia-Free Global Hair Color",
      price: 3499,
      duration: 120,
      badge: "",
      description: "Rich, luminous root-to-tip color using gentle botanical-oil formulas for mirror shine and grey coverage."
    },
    {
      id: "hair-keratin",
      category: "hair",
      name: "Keratin Silk Smoothing Treatment",
      price: 4999,
      duration: 165,
      badge: "Popular",
      description: "Formaldehyde-free frizz elimination restoring mirror softness and humidity resistance for up to 4 months."
    },
    {
      id: "hair-moroccan-spa",
      category: "hair",
      name: "Argan & Botanical Scalp Hair Spa",
      price: 1699,
      duration: 60,
      badge: "",
      description: "Deep nourishing argan oil infusion, ozone mist steam, acupressure head massage, and silk rinse."
    },

    // FACIALS & SKIN
    {
      id: "skin-hydra-glow",
      category: "facials",
      name: "Hydra-Glass Glow Facial",
      price: 2699,
      duration: 70,
      badge: "Popular",
      description: "Gentle vortex exfoliation, painless pore extraction, hyaluronic serum infusion, and LED glow therapy."
    },
    {
      id: "skin-gua-sha",
      category: "facials",
      name: "Rose-Quartz Sculpt & Lift Ritual",
      price: 2399,
      duration: 75,
      badge: "Signature",
      description: "Botanical double cleanse, buccal & rose-quartz gua sha lymphatic drainage, peptide sheet mask, and shoulder release."
    },
    {
      id: "skin-detan",
      category: "facials",
      name: "Vitamin-C Brightening & De-Tan",
      price: 1199,
      duration: 45,
      badge: "",
      description: "Targeted enzyme peel and antioxidant brightening pack for face and neck to revive dull, sun-tired skin."
    },
    {
      id: "skin-cleanup",
      category: "facials",
      name: "Purifying Express Clean-Up",
      price: 999,
      duration: 40,
      badge: "",
      description: "Steam exfoliation, gentle congestion clearing, soothing chamomile clay mask, and SPF hydration."
    },
    {
      id: "skin-body-polish",
      category: "facials",
      name: "Full Body Botanical Silk Polish",
      price: 2999,
      duration: 90,
      badge: "",
      description: "Aromatic rose-almond exfoliation, brightening body pack, warm towel removal, and satin dry-oil veil."
    },

    // BROWS, LASHES & WAXING
    {
      id: "brow-lamination",
      category: "brows",
      name: "Feathery Brow Lamination & Tint",
      price: 1499,
      duration: 45,
      badge: "Popular",
      description: "Restructures and lifts natural brow hairs into a fuller, brushed-up arch with custom tint and shaping."
    },
    {
      id: "lash-lift",
      category: "brows",
      name: "Keratin Lash Lift & Deep Tint",
      price: 1799,
      duration: 55,
      badge: "Signature",
      description: "Lifts, curls, and darkens your natural lashes from the root for an effortless mascara-free flutter lasting 6–8 weeks."
    },
    {
      id: "brow-threading",
      category: "brows",
      name: "Precision Brow Sculpt & Upper Lip",
      price: 249,
      duration: 15,
      badge: "",
      description: "Architectural eyebrow mapping and gentle organic cotton threading finished with cooling aloe gel."
    },
    {
      id: "wax-rica-arms-legs",
      category: "brows",
      name: "Italian Rica Wax — Full Arms & Legs",
      price: 1399,
      duration: 50,
      badge: "Popular",
      description: "Low-temperature white chocolate or avocado Rica wax for silky, low-discomfort hair removal and soft skin."
    },
    {
      id: "wax-full-body",
      category: "brows",
      name: "Complete Gentle Full-Body Rica Wax",
      price: 2499,
      duration: 90,
      badge: "",
      description: "Head-to-toe hygienic single-use cartridge Rica waxing in a private warm suite with soothing post-wax oil."
    },

    // MAKEUP & BRIDAL
    {
      id: "makeup-soft-glam",
      category: "makeup",
      name: "Party Soft-Glam HD Makeup & Hair",
      price: 4499,
      duration: 90,
      badge: "Popular",
      description: "Skin-like luminous HD complexion, bespoke eye artistry, faux mink lashes, and styled waves or sleek bun."
    },
    {
      id: "makeup-bridal",
      category: "makeup",
      name: "Signature Bridal Airbrush Atelier",
      price: 16500,
      duration: 180,
      badge: "Signature",
      description: "Full luxury bridal skin prep, sweat-proof airbrush finish, custom floral/pearl updo, and complete drape styling."
    },
    {
      id: "makeup-engagement",
      category: "makeup",
      name: "Engagement / Reception Luxe Look",
      price: 9500,
      duration: 135,
      badge: "",
      description: "Camera-ready editorial glamour using Chanel, Dior, Charlotte Tilbury & MAC Pro staples with hair styling."
    },
    {
      id: "makeup-draping",
      category: "makeup",
      name: "Saree / Dupatta Draping & Floral Styling",
      price: 1199,
      duration: 35,
      badge: "",
      description: "Crisp sculpted pleating, secure invisible pinning, and fresh gajra or pearl-pin hair finishing."
    }
  ],

  packages: [
    {
      id: "pkg-manipedi",
      tag: "MOST LOVED · SAVE 15%",
      name: "The Mani-Pedi Reset",
      price: 2399,
      originalPrice: 2798,
      duration: 130,
      includes: [
        "Signature Russian Gel Manicure",
        "MOU Rose & Milk Luxury Pedicure",
        "Complimentary Organic Rose Cuticle Elixir",
        "Artisanal Hibiscus Tea & Macaron Service"
      ],
      serviceIds: ["nail-gel-mani", "pedi-rose-milk"]
    },
    {
      id: "pkg-weekend-glow",
      tag: "ESSENTIAL RADIANCE · SAVE 18%",
      name: "The Weekend Glow Edit",
      price: 3199,
      originalPrice: 3747,
      duration: 130,
      includes: [
        "Hydra-Glass Glow Facial (70 min)",
        "Luminous Wash & Silk Blowout",
        "Precision Brow Sculpt & Upper Lip",
        "Complimentary Under-Eye Collagen Patches"
      ],
      serviceIds: ["skin-hydra-glow", "hair-silk-blowout", "brow-threading"]
    },
    {
      id: "pkg-prebridal",
      tag: "LUXURY BRIDAL SUITE · SAVE 20%",
      name: "The Pre-Bridal Sanctuary",
      price: 8999,
      originalPrice: 11294,
      duration: 280,
      includes: [
        "Full Body Botanical Silk Polish & Rica Wax",
        "Rose-Quartz Sculpt & Lift Facial Ritual",
        "Gel Extensions + Gel Spa Pedicure",
        "Argan Botanical Hair Spa & Complimentary Bridal Consult"
      ],
      serviceIds: ["skin-body-polish", "skin-gua-sha", "nail-extensions", "pedi-gel"]
    }
  ],

  stylists: [
    {
      id: "mou",
      name: "Moumita “Mou” Sen",
      role: "Founder & Master Hair Director",
      experience: "12+ Years",
      specialty: "Precision Cuts, Balayage & Bridal Direction",
      image: "assets/images/stylist-1.jpg",
      quote: "True beauty never feels rushed—every appointment should feel like a deep breath."
    },
    {
      id: "rhea",
      name: "Rhea Kapoor",
      role: "Lead Nail Architect",
      experience: "7+ Years",
      specialty: "Russian Manicures, BIAB & Minimalist Nail Art",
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
      category: "Nail Bar"
    },
    {
      src: "assets/images/service-pedicure.jpg",
      title: "Rose & Milk Brass-Bowl Pedicure",
      category: "Foot Sanctuary"
    },
    {
      src: "assets/images/gallery-3.jpg",
      title: "Soft-Glam Bridal Prep",
      category: "Bridal Atelier"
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
      category: "Hair Studio"
    }
  ],

  testimonials: [
    {
      quote: "My Russian gel manicure lasted over three weeks without a single chip, and the rose-milk pedicure literally felt like a mini vacation. Easily the cleanest, calmest women's salon in town.",
      author: "Priyanka Chatterjee",
      service: "Gel Manicure & Rose Pedicure",
      rating: 5
    },
    {
      quote: "I walked in nervous about balayage and walked out obsessed. Mou listened so carefully to what suits my skin tone, and every single tool they used came straight out of a sealed sterilized pouch.",
      author: "Devika Malhotra",
      service: "Balayage & Silk Blowout",
      rating: 5
    },
    {
      quote: "Booked the Pre-Bridal Sanctuary before my wedding—from the gua sha facial glow to the lash lift and gentle Rica waxing, the entire team made me feel pampered like family.",
      author: "Shreya Bose",
      service: "Pre-Bridal Sanctuary",
      rating: 5
    }
  ],

  faqs: [
    {
      question: "How do you maintain hygiene for manicure and pedicure instruments?",
      answer: "Every stainless-steel cuticle nipper, pusher, and drill bit is ultrasonically cleansed and medical-grade autoclave sterilized, then sealed in an individual sterile pouch opened right in front of you. Files, buffers, and waxing cartridges are strictly single-use."
    },
    {
      question: "How long do gel manicures and nail extensions last?",
      answer: "Our structured Russian gel manicures and BIAB overlays typically last 3 to 4 weeks without lifting or dullness. Soft-gel and acrylic extensions last 3 to 5 weeks with an optional infill around week 3."
    },
    {
      question: "Is MOU an exclusively women-only salon?",
      answer: "Yes. Every suite—including our hair lounge, nail & pedicure sanctuary, facial rooms, and waxing cabins—is designed as a comfortable, private space exclusively for women, staffed by trained female specialists."
    },
    {
      question: "Do I need an appointment or do you accept walk-ins?",
      answer: "We welcome walk-ins whenever chairs are open, especially on weekday mornings. However, because our treatments are unhurried, we recommend booking online or via WhatsApp—particularly for weekends, nail extensions, and facials."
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

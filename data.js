/**
 * Soundariya Ladies Beauty Parlour — Bolpur, Santiniketan
 * Centralized editable content configuration.
 * Real Google Maps location & photos, Moumita Kundu owner profile,
 * services & packages (no prices displayed), and latest Instagram posts (@soundariya_2023).
 */
window.SALON_DATA = {
  brand: {
    name: "Soundariya",
    subtitle: "Ladies Beauty Parlour",
    fullName: "Soundariya Ladies Beauty Parlour",
    studioName: "MK Makeup Studio",
    tagline: "Where Every Woman Feels Beautiful",
    city: "Bolpur, Santiniketan",
    phoneDisplay: "+91 79084 44383",
    phoneRaw: "7908444383",
    phoneHref: "+917908444383",
    whatsappNumber: "917908444383",
    instagramHandle: "@soundariya_2023",
    instagramUrl: "https://www.instagram.com/soundariya_2023/",
    muaHandle: "@moumita3804",
    muaUrl: "https://www.instagram.com/moumita3804/",
    facebookUrl: "https://www.facebook.com/profile.php?id=100078140336761&mibextid=ZbWKwL",
    googleMapsUrl: "https://maps.app.goo.gl/8iSmBgf95qNavhPy7",
    googleMapsEmbedUrl:
      "https://maps.google.com/maps?q=Soundariya+Ladies+Beauty+Parlour,+Bolpur+-+Santiniketan+Rd,+Bolpur,+West+Bengal+731204&ll=23.6679359,87.6891388&z=17&output=embed",
    coordinates: { lat: 23.6679359, lng: 87.6891388 },
    plusCode: "MM9Q+5M Bolpur, West Bengal",
    addressBuilding: "Under Uttarayan Apartments",
    addressLine1: "Under Uttarayan Apartments, Bolpur – Santiniketan Rd",
    addressLine2: "Darjipara, Surashree Pally, Bolpur, West Bengal 731204",
    landmark: "Under Uttarayan Apartments · Santiniketan Road · Plus Code: MM9Q+5M",
    announcement: "Under Uttarayan Apartments, Bolpur · 10:30 AM – 9:00 PM (Wednesday Off)",
    closedDayIndex: 3, // Wednesday
    closedDayName: "Wednesday",
    hours: [
      { days: "Mon – Tue & Thu – Sun", time: "10:30 AM – 9:00 PM" },
      { days: "Wednesday", time: "Weekly Off (Closed)" }
    ]
  },

  // Services showcase (informational & consultation-first — zero prices)
  categories: [
    {
      id: "makeup",
      eyebrow: "MK Makeup Studio",
      name: "Bridal & Party Makeup",
      shortName: "Bridal & Makeup",
      image: "assets/images/instagram/post-05-ivory-bridal.jpg",
      blurb: "Traditional Bengali bridal, HD soft-glam, engagement, Briddhi & reception looks tailored to your features.",
      highlights: ["Bengali Bridal", "Engagement & Briddhi", "Party Soft-Glam", "Saree Draping"]
    },
    {
      id: "hair",
      eyebrow: "Hair Studio",
      name: "Hair Cut, Color & Plex Spa",
      shortName: "Hair",
      image: "assets/images/instagram/post-07-plex-treatment.jpg",
      blurb: "Modern Wolf, Butterfly & layered cuts, L'Oréal & Schwarzkopf color, Keratin & 3TENX Plex repair.",
      highlights: ["Wolf & Butterfly Cut", "3TENX Plex Repair", "Keratin Smoothing", "Global Color & Spa"]
    },
    {
      id: "pedicure",
      eyebrow: "Foot Sanctuary",
      name: "Pedicure & Crystal Foot Spa",
      shortName: "Foot Spa",
      image: "assets/images/google/salon-spa-recliner.jpg",
      blurb: "Our signature Lotus Professional Crystal Foot Spa, relaxing warm soaks & plush recliner care.",
      highlights: ["Lotus Crystal Foot Spa", "Classic Spa Pedicure", "Paraffin Hydration", "Gel Polish"]
    },
    {
      id: "facials",
      eyebrow: "Skin & Glow",
      name: "Facials & Skin Care",
      shortName: "Skin & Facials",
      image: "assets/images/service-facial.jpg",
      blurb: "O3+ & Lotus brightening facials, soothing de-tan rituals, express clean-ups & pre-bridal body polishing.",
      highlights: ["O3+ Bridal Facial", "Hydra-Glow Therapy", "De-Tan Ritual", "Body Polishing"]
    },
    {
      id: "nails",
      eyebrow: "Nail Bar",
      name: "Nails & Nail Art",
      shortName: "Nails",
      image: "assets/images/service-nails.jpg",
      blurb: "Classic manicures, mirror-shine gel polish, custom nail extensions & subtle bridal nail art.",
      highlights: ["Gel Manicure", "Nail Extensions", "Bridal Nail Art", "Gentle Removal"]
    },
    {
      id: "brows",
      eyebrow: "Essentials",
      name: "Brows, Threading & Waxing",
      shortName: "Brows & Waxing",
      image: "assets/images/service-brows-makeup.jpg",
      blurb: "Precision eyebrow shaping, brow lamination & gentle Italian Rica waxing in a private cabin.",
      highlights: ["Eyebrow Threading", "Brow Lamination", "Rica Waxing", "Full Body Wax"]
    }
  ],

  // Curated Packages — ZERO prices or discount claims
  packages: [
    {
      id: "pkg-crystal-reset",
      tag: "Most Popular",
      name: "The Crystal Spa & Glow Reset",
      subtitle: "Ideal for weekend self-care & instant radiance",
      includes: [
        "Lotus Professional Crystal Foot Spa",
        "De-Tan & Brightening Facial",
        "Precision Eyebrow Threading",
        "Complimentary Refreshments"
      ]
    },
    {
      id: "pkg-hair-makeover",
      tag: "Signature Hair",
      name: "The Hair Transformation Edit",
      subtitle: "Fresh face-framing shape with silky glass-shine repair",
      includes: [
        "Wolf / Butterfly / Layered Haircut",
        "3TENX Plex Bond-Repair Treatment",
        "Silk Round-Brush Blowout",
        "Relaxing Scalp Massage & Serum Finish"
      ]
    },
    {
      id: "pkg-prebridal",
      tag: "Bridal Sanctuary",
      name: "The Pre-Bridal Glow Package",
      subtitle: "Complete wedding-ready skin, hair & nail prep",
      includes: [
        "O3+ Bridal Brightening Facial",
        "Pre-Bridal Full Body Polishing",
        "Lotus Crystal Foot Spa & Gel Nails",
        "1-on-1 Bridal Consultation with Moumita"
      ]
    }
  ],

  // Only Moumita Kundu — Main Owner, Founder & Lead Stylist
  stylists: [
    {
      id: "moumita",
      name: "Moumita Kundu",
      role: "Founder, Owner & Master Stylist",
      studio: "Soundariya Ladies Beauty Parlour & MK Makeup Studio",
      experience: "12+ Years Experience",
      specialty: "Bengali & HD Bridal Makeup · Precision Haircuts · Skin & Hair Transformations",
      image: "assets/images/moumita-founder.jpg",
      avatarImage: "assets/images/moumita-avatar.jpg",
      receptionImage: "assets/images/google/moumita-reception.jpg",
      quote:
        "True beauty never feels rushed — every woman who walks into Soundariya deserves personal attention, genuine care, and a look made just for her.",
      bio:
        "As the founder, owner, and main stylist of Soundariya Ladies Beauty Parlour & MK Makeup Studio in Bolpur–Santiniketan, Moumita Kundu personally crafts and oversees every bridal makeover, advance haircut, hair repair ritual, and skincare session. Combining years of certified artistry with authentic brands like L'Oréal Professionnel, Schwarzkopf, O3+, and Lotus Professional, she has created a calm, modern, women-only sanctuary under Uttarayan Apartments.",
      highlights: [
        "Bengali & HD Bridal Makeup",
        "Wolf, Butterfly & Layered Cuts",
        "3TENX Plex & Keratin Therapy",
        "O3+ & Lotus Pro Skin Care",
        "Personal 1-on-1 Styling"
      ]
    }
  ],

  // Real photos taken directly from Soundariya Ladies Beauty Parlour's Google Maps page
  salonSpaces: [
    {
      src: "assets/images/google/storefront-moumita.jpg",
      title: "Soundariya Salon — Under Uttarayan Apartments",
      category: "Exterior",
      caption: "Our freshly redesigned salon entrance on Bolpur – Santiniketan Rd with owner Moumita Kundu."
    },
    {
      src: "assets/images/google/moumita-reception.jpg",
      title: "Reception & Branded Product Lounge",
      category: "Reception",
      caption: "Moumita Kundu at our glowing arched reception stocked with O3+, Cetaphil, Kérastase & Schwarzkopf."
    },
    {
      src: "assets/images/google/salon-styling-floor.jpg",
      title: "Arched Rose-Gold Styling Floor",
      category: "Hair & Styling",
      caption: "Three backlit arched styling mirrors, marble walls, and plush mauve styling chairs."
    },
    {
      src: "assets/images/google/salon-shampoo-lounge.jpg",
      title: "Relaxing Hair-Wash & Shampoo Zone",
      category: "Hair Spa",
      caption: "Dedicated reclining ceramic wash stations bathed in calm ambient lighting."
    },
    {
      src: "assets/images/google/salon-spa-recliner.jpg",
      title: "Luxury Pedicure & Crystal Foot Spa Chair",
      category: "Foot Spa",
      caption: "Plush quilted mauve recliner lounge designed for Lotus Crystal Foot Spa & pedicures."
    },
    {
      src: "assets/images/google/mk-makeup-studio.jpg",
      title: "MK Makeup Studio — Bridal Suite",
      category: "Bridal Studio",
      caption: "Moumita Kundu's dedicated bridal & makeover studio space inside Soundariya Salon."
    },
    {
      src: "assets/images/google/salon-products-shelf.jpg",
      title: "Certified Salon-Grade Products",
      category: "Pro Brands",
      caption: "100% genuine L'Oréal Majirel, Schwarzkopf, Streax Pro, and nourishing haircare formulas."
    }
  ],

  // Real Instagram profile & latest 12 posts fetched from https://www.instagram.com/soundariya_2023/
  instagramProfile: {
    handle: "@soundariya_2023",
    name: "SOUNDARIYA’S MAKEOVER",
    category: "MUA | Beauty Salon",
    location: "Santiniketan, Bolpur",
    postsCount: 109,
    followersCount: 122,
    avatar: "assets/images/instagram/profile.jpg",
    url: "https://www.instagram.com/soundariya_2023/",
    collabHandle: "@moumita3804"
  },

  instagramPosts: [
    {
      id: "ig-01",
      title: "Lotus Professional Crystal Foot Spa",
      category: "spa",
      categoryLabel: "Foot Spa",
      mediaType: "reel",
      date: "May 20, 2025",
      image: "assets/images/instagram/post-01-foot-spa.jpg",
      permalink: "https://www.instagram.com/moumita3804/reel/DJ390smy1m3/",
      caption:
        "Get a relaxing Foot Spa from Lotus Professional Crystal Spa at Soundariya Ladies Beauty Parlour, Santiniketan Road, Bolpur. Call 7908444383 to book.",
      tags: ["#footspa", "#pedicure", "#lotusprofessional"]
    },
    {
      id: "ig-02",
      title: "Fresh Textured Wolf Haircut",
      category: "hair",
      categoryLabel: "Haircut",
      mediaType: "reel",
      date: "May 2025",
      image: "assets/images/instagram/post-02-wolf-haircut.jpg",
      permalink: "https://www.instagram.com/moumita3804/reel/DJb0T4xSR2T/",
      caption:
        "Modern face-framing Wolf Haircut crafted at Soundariya Ladies Beauty Parlour, Santiniketan Road, Bolpur. Soft movement and effortless volume.",
      tags: ["#wolfhaircut", "#layershaircut", "#santiniketan"]
    },
    {
      id: "ig-03",
      title: "Teal Banarasi Party Glam Makeup",
      category: "bridal",
      categoryLabel: "Party Makeup",
      mediaType: "carousel",
      date: "May 8, 2025",
      image: "assets/images/instagram/post-03-party-makeup.jpg",
      permalink: "https://www.instagram.com/moumita3804/p/DJZS4r-y2JZ/",
      caption:
        "Party Makeup look paired with a teal Banarasi silk saree, soft curls, and luminous rose-berry lip by Moumita Kundu at Soundariya Ladies Beauty Parlour.",
      tags: ["#partymakeup", "#makeuplooks", "#bolpur"]
    },
    {
      id: "ig-04",
      title: "Bouncy Butterfly & Layer Haircut",
      category: "hair",
      categoryLabel: "Haircut",
      mediaType: "reel",
      date: "May 2025",
      image: "assets/images/instagram/post-04-butterfly-haircut.jpg",
      permalink: "https://www.instagram.com/moumita3804/reel/DJYeoEFyfxc/",
      caption:
        "Feathered Butterfly & Layered Haircut with bouncy blow-dry finish at Soundariya Ladies Beauty Parlour, Bolpur – Santiniketan.",
      tags: ["#butterflyhaircut", "#layerhaircut", "#bolpur"]
    },
    {
      id: "ig-05",
      title: "Ivory Bridal Editorial Makeover",
      category: "bridal",
      categoryLabel: "Bridal Makeup",
      mediaType: "photo",
      date: "Apr 30, 2025",
      image: "assets/images/instagram/post-05-ivory-bridal.jpg",
      permalink: "https://www.instagram.com/moumita3804/p/DJETGdkyDpC/",
      caption:
        "Bridal Booking Open! Dreamy ivory-and-gold bridal makeover with luminous HD skin, warm rose-gold eyes, and classic red roses by Moumita Kundu.",
      tags: ["#bridalmakeup", "#santiniketanmakeupartist", "#bookingopen"]
    },
    {
      id: "ig-06",
      title: "Soft Flowing Long Layers Cut",
      category: "hair",
      categoryLabel: "Haircut",
      mediaType: "reel",
      date: "Apr 29, 2025",
      image: "assets/images/instagram/post-06-long-layers.jpg",
      permalink: "https://www.instagram.com/moumita3804/reel/DJBSK8sS2CI/",
      caption:
        "Long Layers haircut styled with natural bounce while preserving length and shine — done at Soundariya Ladies Beauty Parlour.",
      tags: ["#longlayers", "#haircut", "#bolpursantiniketan"]
    },
    {
      id: "ig-07",
      title: "3TENX Plex Gloss Hair Treatment",
      category: "hair",
      categoryLabel: "Hair Spa",
      mediaType: "reel",
      date: "Apr 27, 2025",
      image: "assets/images/instagram/post-07-plex-treatment.jpg",
      permalink: "https://www.instagram.com/moumita3804/reel/DI8z1rWyjFz/",
      caption:
        "Silky, frizz-free, glass-shine hair transformation after our 3TENX Plex Repair Treatment at Soundariya Ladies Beauty Parlour.",
      tags: ["#plextreatment", "#3tenx", "#haircare"]
    },
    {
      id: "ig-08",
      title: "Traditional Bengali Bride Makeover",
      category: "bridal",
      categoryLabel: "Bengali Bride",
      mediaType: "carousel",
      date: "Mar 4, 2025",
      image: "assets/images/instagram/post-08-bengali-bride.jpg",
      permalink: "https://www.instagram.com/soundariya_2023/p/DGxsZpmy84O/",
      caption:
        "Timeless Bengali Bride in crimson Banarasi, delicate hand-painted chandan kalka art, shola mukut, and radiant long-wear bridal makeup.",
      tags: ["#bengalibride", "#bride", "#bolpurshantiniketan"]
    },
    {
      id: "ig-09",
      title: "Bengali Bridal Draping & Veil Setting",
      category: "bridal",
      categoryLabel: "Bengali Bride",
      mediaType: "reel",
      date: "Mar 3, 2025",
      image: "assets/images/instagram/post-09-bride-booking.jpg",
      permalink: "https://www.instagram.com/moumita3804/reel/DGvss3tSfpt/",
      caption:
        "Bengali Bride Booking Open! Contact 7908444383 for complete bridal makeup, traditional kalka artwork, jewellery setting & veil draping.",
      tags: ["#bengalibride", "#bridalbooking", "#bolpurmakeupartist"]
    },
    {
      id: "ig-10",
      title: "Royal Blue Saree Engagement Glam",
      category: "bridal",
      categoryLabel: "Engagement",
      mediaType: "carousel",
      date: "Feb 8, 2025",
      image: "assets/images/instagram/post-10-engagement-makeup.jpg",
      permalink: "https://www.instagram.com/moumita3804/p/DFzSWyVyuuS/",
      caption:
        "Graceful Engagement Makeup with fresh jasmine florals, soft matte berry lip, and clean glowing base at Soundariya Ladies Beauty Parlour.",
      tags: ["#engagementmakeup", "#bengalibrides", "#soundariya"]
    },
    {
      id: "ig-11",
      title: "Traditional Briddhi Ceremony Look",
      category: "bridal",
      categoryLabel: "Briddhi Look",
      mediaType: "reel",
      date: "Feb 5, 2025",
      image: "assets/images/instagram/post-11-briddhi-look.jpg",
      permalink: "https://www.instagram.com/moumita3804/reel/DFsUAO6yzUg/",
      caption:
        "Classic Bengali Briddhi pre-wedding ceremonial look with white-and-red silk saree draping, soft curls, and traditional mukut styling.",
      tags: ["#briddhilook", "#bengalibridal", "#santiniketan"]
    },
    {
      id: "ig-12",
      title: "Voluminous Advance Layered Haircut",
      category: "hair",
      categoryLabel: "Haircut",
      mediaType: "reel",
      date: "Jan 29, 2025",
      image: "assets/images/instagram/post-12-advance-haircut.jpg",
      permalink: "https://www.instagram.com/moumita3804/reel/DFaOe7syb84/",
      caption:
        "Sleek, voluminous Advance Layered Haircut styled to perfection at Soundariya Ladies Beauty Parlour, Bolpur. Call 7908444383.",
      tags: ["#advancehaircut", "#layers", "#bolpur"]
    }
  ],

  testimonials: [
    {
      quote:
        "Moumita di made my Bengali bridal look beyond anything I imagined. The kalka art, base finish, and Banarasi draping stayed spotless all night long.",
      author: "Anwesha Saha",
      service: "Bengali Bridal Makeover · Google Reviewer",
      rating: 5
    },
    {
      quote:
        "Good service and such a clean, newly designed parlour right under Uttarayan Apartments on Santiniketan Road. Every visit feels relaxed and unhurried.",
      author: "Arijit Ghosh",
      service: "Verified Google Review · Bolpur",
      rating: 5
    },
    {
      quote:
        "Tried the Lotus Crystal Foot Spa and Butterfly layered haircut here — Moumita personally took care of the cut and explained every product used. Best ladies parlour in Bolpur!",
      author: "Dippanita Ghosh",
      service: "Crystal Foot Spa & Layered Cut",
      rating: 5
    }
  ],

  faqs: [
    {
      question: "Where exactly is Soundariya Ladies Beauty Parlour located?",
      answer:
        "We are located under Uttarayan Apartments on Bolpur – Santiniketan Road, Darjipara, Surashree Pally, Bolpur, West Bengal 731204 (Plus Code: MM9Q+5M). Tap 'Directions' to open our exact pin on Google Maps."
    },
    {
      question: "What are your opening hours and weekly closing day?",
      answer:
        "We are open from 10:30 AM to 9:00 PM on Monday, Tuesday, Thursday, Friday, Saturday, and Sunday. Wednesday is our weekly off."
    },
    {
      question: "Does Moumita Kundu personally handle bridal makeup and haircuts?",
      answer:
        "Yes! Moumita Kundu is the founder, owner, and main stylist at Soundariya Ladies Beauty Parlour & MK Makeup Studio. She personally leads bridal makeovers, engagement/Briddhi looks, advance haircuts, and hair treatments."
    },
    {
      question: "How do I enquire about bridal packages or book a slot?",
      answer:
        "Simply call or WhatsApp Moumita directly at 7908444383 (+91 79084 44383), or tap 'Book Visit' to send your preferred date, time, and occasion straight on WhatsApp for a personalized consultation."
    },
    {
      question: "Which professional brands do you use for hair and skincare?",
      answer:
        "We use 100% authentic, salon-certified brands including L'Oréal Professionnel (Majirel), Schwarzkopf Professional (IGORA & BC Bonacure), Kérastase, O3+, Lotus Professional, Cetaphil, and 3TENX Plex."
    },
    {
      question: "Is this an exclusively women-only beauty parlour?",
      answer:
        "Yes. Soundariya Ladies Beauty Parlour is a private, hygienic, calm, women-only space where every woman can relax comfortably — from quick threading to a full pre-bridal day."
    }
  ]
};

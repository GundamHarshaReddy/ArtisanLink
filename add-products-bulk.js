const SUPABASE_URL = 'https://ubwzmhxpwthshwizlzka.supabase.co';
const SERVICE_ROLE_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InVid3ptaHhwd3Roc2h3aXpsemthIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc4MjAzMTQ2OSwiZXhwIjoyMDk3NjA3NDY5fQ._BFm46FeqJjQArwvUiTzmQlUqKqicHZG5w_unB9uXLc';

const headers = {
  'apikey': SERVICE_ROLE_KEY,
  'Authorization': `Bearer ${SERVICE_ROLE_KEY}`,
  'Content-Type': 'application/json',
  'Prefer': 'return=representation'
};

const products = [
  // ============ BANGLES (3 products) ============
  {
    product: {
      name: 'Silver Lotus Bangle',
      description: 'Premium sterling silver bangle with hand-engraved lotus motifs symbolizing purity and elegance.',
      detailed_description: 'Crafted from 925 sterling silver, this bangle features exquisite lotus engravings that symbolize purity and new beginnings. The oxidized finish gives it a vintage appeal while the adjustable clasp ensures a perfect fit. Each piece undergoes a meticulous 7-step finishing process for a lasting shine.',
      base_price: 1,
      category: 'bangles',
      sizes: ['2.2', '2.4', '2.6', '2.8'],
      materials: ['925 Sterling Silver', 'Oxidized Finish'],
      features: ['Handcrafted', 'Adjustable Clasp', 'Anti-Tarnish', 'Hallmarked'],
      care_instructions: 'Polish with silver cloth. Store in airtight pouch. Avoid chemicals and water.',
      is_featured: true,
      tags: ['bangles', 'silver', 'lotus', 'traditional', 'handcrafted'],
      average_rating: 4.3,
      total_reviews: 3
    },
    variants: [
      { color: 'Oxidized Silver', color_code: '#808080', images: ['https://images.unsplash.com/photo-1573408301185-9146fe634ad0?w=600', 'https://images.unsplash.com/photo-1506630448388-4e683c67ddb0?w=600'], stock: 18, price_adjustment: 0 },
      { color: 'Bright Silver', color_code: '#C0C0C0', images: ['https://images.unsplash.com/photo-1588444837495-c6cfeb53ee55?w=600', 'https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?w=600'], stock: 22, price_adjustment: 0 }
    ],
    reviews: [
      { user_name: 'Anita Desai', user_email: 'anita@example.com', user_gender: 'female', rating: 5, comment: 'The lotus engraving is so detailed! Absolutely love the oxidized finish. Worth every penny.', verified_purchase: true },
      { user_name: 'Sunita Rao', user_email: 'sunita@example.com', user_gender: 'female', rating: 4, comment: 'Beautiful design, comfortable to wear all day. The silver quality is excellent.', verified_purchase: true },
      { user_name: 'Deepa M', user_email: 'deepa@example.com', user_gender: 'female', rating: 4, comment: 'Gorgeous bangle, received many compliments. Shipping was fast too!', verified_purchase: false }
    ]
  },
  {
    product: {
      name: 'Kundan Studded Bangle Set',
      description: 'Traditional Kundan-studded bangle set with intricate meenakari work, perfect for festive occasions.',
      detailed_description: 'This stunning set of 4 bangles features authentic Kundan stones set in a gold-plated brass base with vibrant meenakari enamel work on the inner surface. The combination of red and green stones creates a regal look. Ideal for weddings, Diwali celebrations, and traditional ceremonies.',
      base_price: 1,
      category: 'bangles',
      sizes: ['2.4', '2.6', '2.8'],
      materials: ['Gold Plated Brass', 'Kundan Stones', 'Meenakari Enamel'],
      features: ['Set of 4', 'Authentic Kundan', 'Meenakari Work', 'Festive Wear'],
      care_instructions: 'Wipe with soft cloth after wearing. Store separately to avoid scratches. Keep away from moisture.',
      is_featured: false,
      tags: ['bangles', 'kundan', 'traditional', 'wedding', 'festive', 'meenakari'],
      average_rating: 4.7,
      total_reviews: 2
    },
    variants: [
      { color: 'Royal Red & Gold', color_code: '#C41E3A', images: ['https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=600', 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=600'], stock: 10, price_adjustment: 0 },
      { color: 'Emerald Green & Gold', color_code: '#046307', images: ['https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=600', 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=600'], stock: 8, price_adjustment: 0 }
    ],
    reviews: [
      { user_name: 'Ritu Kapoor', user_email: 'ritu@example.com', user_gender: 'female', rating: 5, comment: 'Wore these to my sister\'s wedding and got SO many compliments! The Kundan work is beautiful.', verified_purchase: true },
      { user_name: 'Neha Joshi', user_email: 'neha@example.com', user_gender: 'female', rating: 4, comment: 'Stunning set for the price. Meenakari work is detailed. Perfect for festive season!', verified_purchase: true }
    ]
  },
  {
    product: {
      name: 'Diamond-Cut Slim Bangle',
      description: 'Modern diamond-cut slim bangle in rhodium-plated finish, perfect for stacking and everyday elegance.',
      detailed_description: 'This contemporary slim bangle features precision diamond-cut facets that catch light beautifully from every angle. The rhodium plating ensures a mirror-like finish that resists tarnishing. Designed for the modern woman who appreciates understated luxury. Looks stunning worn alone or stacked in multiples.',
      base_price: 1,
      category: 'bangles',
      sizes: ['2.2', '2.4', '2.6'],
      materials: ['Rhodium Plated', 'Stainless Steel Core'],
      features: ['Diamond-Cut Finish', 'Stackable Design', 'Everyday Wear', 'Water Resistant'],
      care_instructions: 'Rinse with mild soap and water. Pat dry. Rhodium plating is water-resistant but avoid harsh chemicals.',
      is_featured: true,
      tags: ['bangles', 'modern', 'slim', 'stackable', 'everyday', 'minimalist'],
      average_rating: 4.6,
      total_reviews: 2
    },
    variants: [
      { color: 'Silver Rhodium', color_code: '#E8E8E8', images: ['https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=600', 'https://images.unsplash.com/photo-1573408301185-9146fe634ad0?w=600'], stock: 30, price_adjustment: 0 },
      { color: 'Rose Gold', color_code: '#E8B4B8', images: ['https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=600', 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=600'], stock: 25, price_adjustment: 0 }
    ],
    reviews: [
      { user_name: 'Aisha Khan', user_email: 'aisha@example.com', user_gender: 'female', rating: 5, comment: 'I bought 3 of these to stack together and they look AMAZING! So sleek and modern.', verified_purchase: true },
      { user_name: 'Pooja V', user_email: 'pooja@example.com', user_gender: 'female', rating: 4, comment: 'Perfect everyday bangle. Lightweight and the diamond-cut sparkle is gorgeous in sunlight.', verified_purchase: true }
    ]
  },

  // ============ NECKLACES (2 products) ============
  {
    product: {
      name: 'Pearl Drop Choker Necklace',
      description: 'Elegant freshwater pearl choker with a delicate gold chain, blending classic charm with modern style.',
      detailed_description: 'This stunning choker features genuine freshwater pearls suspended from a fine 18K gold-plated chain. The adjustable length (14-16 inches) makes it versatile for both high-neck and low-cut outfits. Each pearl is hand-selected for its luster and shape, ensuring a luxurious look. Comes with a matching extender chain.',
      base_price: 1,
      category: 'necklaces',
      sizes: ['14 inch', '15 inch', '16 inch'],
      materials: ['Freshwater Pearls', '18K Gold Plated Chain', 'Lobster Clasp'],
      features: ['Genuine Pearls', 'Adjustable Length', 'Hypoallergenic', 'Gift Wrapped'],
      care_instructions: 'Pearls are delicate - avoid perfume, hairspray, and water. Wipe with soft cloth after each wear. Store flat in a soft pouch.',
      is_featured: true,
      tags: ['necklaces', 'pearl', 'choker', 'elegant', 'bridal', 'classic'],
      average_rating: 4.8,
      total_reviews: 3
    },
    variants: [
      { color: 'White Pearl & Gold', color_code: '#FFFDD0', images: ['https://images.unsplash.com/photo-1599643477877-530eb83abc8e?w=600', 'https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=600'], stock: 12, price_adjustment: 0 },
      { color: 'Blush Pearl & Rose Gold', color_code: '#F4C2C2', images: ['https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=600', 'https://images.unsplash.com/photo-1596944924616-7b38e7cfac36?w=600'], stock: 10, price_adjustment: 0 }
    ],
    reviews: [
      { user_name: 'Divya Nair', user_email: 'divya@example.com', user_gender: 'female', rating: 5, comment: 'The pearls have an incredible luster! Wore it to a cocktail party and it elevated my entire look. Absolutely love it!', verified_purchase: true },
      { user_name: 'Shruti Iyer', user_email: 'shruti@example.com', user_gender: 'female', rating: 5, comment: 'Such a timeless piece. The quality of the pearls is amazing for this price. Beautiful packaging too!', verified_purchase: true },
      { user_name: 'Lakshmi R', user_email: 'lakshmi@example.com', user_gender: 'female', rating: 4, comment: 'Elegant choker, perfect for both traditional and western outfits. The adjustable chain is a nice touch.', verified_purchase: false }
    ]
  },
  {
    product: {
      name: 'Layered Temple Necklace',
      description: 'Grand multi-layered temple necklace with Lakshmi motifs, a showstopper for weddings and special occasions.',
      detailed_description: 'This magnificent temple necklace features three cascading layers adorned with traditional Lakshmi coin motifs and kemp stone accents. Crafted in matte gold-plated brass, it replicates the grandeur of antique South Indian temple jewelry. The intricate detailing and rich finish make it a perfect statement piece for bridal wear and festive occasions.',
      base_price: 1,
      category: 'necklaces',
      sizes: ['18 inch', '20 inch'],
      materials: ['Matte Gold Plated Brass', 'Kemp Stones', 'Lakshmi Coin Motifs'],
      features: ['Multi-Layered', 'Temple Jewelry Style', 'Bridal Collection', 'Antique Finish'],
      care_instructions: 'Store in velvet box. Avoid water and chemicals. Clean with dry soft brush only.',
      is_featured: true,
      tags: ['necklaces', 'temple', 'wedding', 'bridal', 'traditional', 'south-indian', 'statement'],
      average_rating: 4.9,
      total_reviews: 2
    },
    variants: [
      { color: 'Antique Gold', color_code: '#CD9B1D', images: ['https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=600', 'https://images.unsplash.com/photo-1599643477877-530eb83abc8e?w=600'], stock: 6, price_adjustment: 0 },
      { color: 'Matte Gold with Red Kemp', color_code: '#B8860B', images: ['https://images.unsplash.com/photo-1596944924616-7b38e7cfac36?w=600', 'https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=600'], stock: 5, price_adjustment: 0 }
    ],
    reviews: [
      { user_name: 'Padma Lakshmi', user_email: 'padma@example.com', user_gender: 'female', rating: 5, comment: 'This necklace is a MASTERPIECE! Wore it for my engagement and everyone thought it was real gold. Unbelievable quality!', verified_purchase: true },
      { user_name: 'Vaishali S', user_email: 'vaishali@example.com', user_gender: 'female', rating: 5, comment: 'Stunning temple jewelry! The layered design and Lakshmi motifs are breathtaking. A must-have for every Indian woman.', verified_purchase: true }
    ]
  },

  // ============ BRACELETS (2 products) ============
  {
    product: {
      name: 'Crystal Charm Bracelet',
      description: 'Sparkling crystal-studded charm bracelet with dangling heart and star charms for a playful, glamorous look.',
      detailed_description: 'This eye-catching bracelet features a mix of faceted crystal beads and delicate gold-plated charms including hearts, stars, and crescent moons. The adjustable lobster clasp fits most wrist sizes. The crystals catch light beautifully, creating a dazzling effect perfect for date nights and parties.',
      base_price: 1,
      category: 'bracelets',
      sizes: ['Small (6")', 'Medium (7")', 'Large (8")'],
      materials: ['Crystal Beads', '18K Gold Plated Charms', 'Stainless Steel Wire'],
      features: ['Adjustable Fit', 'Dangling Charms', 'Sparkle Finish', 'Lightweight'],
      care_instructions: 'Avoid pulling on charms. Store flat to prevent tangling. Clean crystals with dry microfiber cloth.',
      is_featured: false,
      tags: ['bracelets', 'crystal', 'charm', 'trendy', 'party', 'gift'],
      average_rating: 4.4,
      total_reviews: 3
    },
    variants: [
      { color: 'Clear Crystal & Gold', color_code: '#FFD700', images: ['https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=600', 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=600'], stock: 20, price_adjustment: 0 },
      { color: 'Pink Crystal & Rose Gold', color_code: '#FF69B4', images: ['https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=600', 'https://images.unsplash.com/photo-1573408301185-9146fe634ad0?w=600'], stock: 15, price_adjustment: 0 }
    ],
    reviews: [
      { user_name: 'Tanya Singh', user_email: 'tanya@example.com', user_gender: 'female', rating: 5, comment: 'So pretty and sparkly! The charms are adorable and it looks way more expensive than it is.', verified_purchase: true },
      { user_name: 'Rhea Khanna', user_email: 'rhea@example.com', user_gender: 'female', rating: 4, comment: 'Love the crystal beads! Perfect for adding some glam to a casual outfit.', verified_purchase: true },
      { user_name: 'Simran P', user_email: 'simran@example.com', user_gender: 'female', rating: 4, comment: 'Bought this as a gift for my bestie and she loved it! The packaging was beautiful too.', verified_purchase: true }
    ]
  },
  {
    product: {
      name: 'Woven Leather & Gold Bracelet',
      description: 'Unisex hand-woven genuine leather bracelet with a magnetic gold-plated clasp for effortless style.',
      detailed_description: 'This premium bracelet combines hand-woven genuine leather strands with a sleek gold-plated magnetic clasp. The braided pattern adds texture and character, making it a versatile accessory for both men and women. Layer it with watches or other bracelets for a trendy stacked look. The magnetic clasp makes it easy to put on and take off with one hand.',
      base_price: 1,
      category: 'bracelets',
      sizes: ['Small (6.5")', 'Medium (7.5")', 'Large (8.5")'],
      materials: ['Genuine Leather', 'Gold Plated Stainless Steel Clasp', 'Magnetic Closure'],
      features: ['Unisex Design', 'Hand-Woven', 'Magnetic Clasp', 'Stackable'],
      care_instructions: 'Keep leather dry. Apply leather conditioner monthly. Avoid prolonged sun exposure to prevent fading.',
      is_featured: false,
      tags: ['bracelets', 'leather', 'unisex', 'casual', 'modern', 'stackable'],
      average_rating: 4.5,
      total_reviews: 2
    },
    variants: [
      { color: 'Black Leather & Gold', color_code: '#1C1C1C', images: ['https://images.unsplash.com/photo-1573408301185-9146fe634ad0?w=600', 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=600'], stock: 25, price_adjustment: 0 },
      { color: 'Brown Leather & Gold', color_code: '#8B4513', images: ['https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=600', 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=600'], stock: 20, price_adjustment: 0 }
    ],
    reviews: [
      { user_name: 'Arjun Mehra', user_email: 'arjun@example.com', user_gender: 'male', rating: 5, comment: 'Looks and feels premium! The magnetic clasp is so convenient. I wear it daily with my watch.', verified_purchase: true },
      { user_name: 'Nisha Gupta', user_email: 'nisha@example.com', user_gender: 'female', rating: 4, comment: 'Got the brown one and it goes with everything. Great quality leather and the weaving is beautiful.', verified_purchase: true }
    ]
  },

  // ============ RINGS (2 products) ============
  {
    product: {
      name: 'Emerald Solitaire Statement Ring',
      description: 'Stunning emerald-green CZ solitaire ring in a vintage-inspired halo setting with pavé band.',
      detailed_description: 'This breathtaking ring features a brilliant emerald-cut cubic zirconia center stone (8mm) surrounded by a halo of micro-pavé clear stones. The band is adorned with additional pavé stones for extra sparkle. Set in rhodium-plated brass for a platinum-like appearance. The vintage-inspired design makes it perfect as a cocktail ring or an alternative engagement ring.',
      base_price: 1,
      category: 'rings',
      sizes: ['5', '6', '7', '8', '9'],
      materials: ['Rhodium Plated Brass', 'AAA Cubic Zirconia', 'Micro-Pavé Setting'],
      features: ['Emerald Cut Stone', 'Halo Setting', 'Pavé Band', 'Tarnish Resistant'],
      care_instructions: 'Remove before washing hands. Clean with jewelry cleaning solution. Store separately to avoid scratching other jewelry.',
      is_featured: true,
      tags: ['rings', 'emerald', 'solitaire', 'statement', 'cocktail', 'vintage'],
      average_rating: 4.7,
      total_reviews: 3
    },
    variants: [
      { color: 'Emerald Green & Silver', color_code: '#50C878', images: ['https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=600', 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=600'], stock: 12, price_adjustment: 0 },
      { color: 'Sapphire Blue & Silver', color_code: '#0F52BA', images: ['https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=600', 'https://images.unsplash.com/photo-1573408301185-9146fe634ad0?w=600'], stock: 10, price_adjustment: 0 },
      { color: 'Ruby Red & Gold', color_code: '#E0115F', images: ['https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=600', 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=600'], stock: 8, price_adjustment: 0 }
    ],
    reviews: [
      { user_name: 'Isha Malhotra', user_email: 'isha@example.com', user_gender: 'female', rating: 5, comment: 'This ring is GORGEOUS! The emerald stone sparkles like crazy. People keep asking if it is a real diamond ring. 10/10!', verified_purchase: true },
      { user_name: 'Manju B', user_email: 'manju@example.com', user_gender: 'female', rating: 5, comment: 'Got the sapphire blue version for my anniversary. My husband thought I spent a fortune. Best purchase ever!', verified_purchase: true },
      { user_name: 'Sonal Verma', user_email: 'sonal@example.com', user_gender: 'female', rating: 4, comment: 'Beautiful cocktail ring. The halo setting is stunning. Just be careful with sizing - I suggest going half a size up.', verified_purchase: true }
    ]
  },
  {
    product: {
      name: 'Minimalist Stacking Ring Set',
      description: 'Set of 5 ultra-thin minimalist stacking rings in mixed metals for effortless everyday chic.',
      detailed_description: 'This curated set of 5 ultra-thin rings is designed to be mixed, matched, and stacked to create your own unique look. Includes 2 plain bands, 1 twisted wire band, 1 beaded band, and 1 tiny CZ-studded band. Available in gold, silver, and rose gold tones. Made from hypoallergenic stainless steel, these rings are perfect for everyday wear and won\'t irritate sensitive skin.',
      base_price: 1,
      category: 'rings',
      sizes: ['5', '6', '7', '8'],
      materials: ['Hypoallergenic Stainless Steel', 'Gold/Rose Gold/Silver Plating', 'Micro CZ Stones'],
      features: ['Set of 5 Rings', 'Stackable Design', 'Hypoallergenic', 'Water Resistant', 'Mix & Match'],
      care_instructions: 'These rings are water-resistant! Simply rinse with water and dry. Avoid harsh chemicals.',
      is_featured: false,
      tags: ['rings', 'minimalist', 'stacking', 'everyday', 'set', 'modern', 'trendy'],
      average_rating: 4.6,
      total_reviews: 2
    },
    variants: [
      { color: 'Gold Tones', color_code: '#FFD700', images: ['https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=600', 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=600'], stock: 30, price_adjustment: 0 },
      { color: 'Silver Tones', color_code: '#C0C0C0', images: ['https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=600', 'https://images.unsplash.com/photo-1573408301185-9146fe634ad0?w=600'], stock: 28, price_adjustment: 0 },
      { color: 'Rose Gold Tones', color_code: '#E8B4B8', images: ['https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=600', 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=600'], stock: 25, price_adjustment: 0 }
    ],
    reviews: [
      { user_name: 'Kriti Deshmukh', user_email: 'kriti@example.com', user_gender: 'female', rating: 5, comment: 'Obsessed with these! I wear them every single day and they haven\'t tarnished at all. The stacking possibilities are endless.', verified_purchase: true },
      { user_name: 'Aditi Shah', user_email: 'aditi@example.com', user_gender: 'female', rating: 4, comment: 'Great quality for the price. The twisted wire band is my favorite. Just wish they had half sizes too.', verified_purchase: true }
    ]
  },

  // ============ ANKLETS (1 product) ============
  {
    product: {
      name: 'Silver Ghungroo Anklet',
      description: 'Traditional silver-plated anklet with tinkling ghungroo bells and delicate chain links.',
      detailed_description: 'This charming anklet captures the essence of Indian tradition with its row of tiny ghungroo (bell) charms that create a soft, melodic jingle as you walk. Made from nickel-free silver-plated alloy with a secure lobster clasp and 2-inch extender chain. The combination of flat chain links and round bell charms creates a beautiful layered effect. Perfect for ethnic outfits, beach days, and festive occasions.',
      base_price: 1,
      category: 'anklets',
      sizes: ['9 inch', '10 inch', '11 inch'],
      materials: ['Silver Plated Alloy', 'Nickel-Free', 'Ghungroo Bells'],
      features: ['Jingling Bells', 'Adjustable with Extender', 'Nickel-Free', 'Traditional Design'],
      care_instructions: 'Avoid wearing in water. Clean with dry cloth. Store in a pouch to prevent tangling of bells.',
      is_featured: true,
      tags: ['anklets', 'silver', 'ghungroo', 'traditional', 'bells', 'ethnic', 'payal'],
      average_rating: 4.5,
      total_reviews: 3
    },
    variants: [
      { color: 'Classic Silver', color_code: '#C0C0C0', images: ['https://images.unsplash.com/photo-1573408301185-9146fe634ad0?w=600', 'https://images.unsplash.com/photo-1588444837495-c6cfeb53ee55?w=600'], stock: 20, price_adjustment: 0 },
      { color: 'Oxidized Silver', color_code: '#808080', images: ['https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=600', 'https://images.unsplash.com/photo-1506630448388-4e683c67ddb0?w=600'], stock: 15, price_adjustment: 0 }
    ],
    reviews: [
      { user_name: 'Jaya Krishnan', user_email: 'jaya@example.com', user_gender: 'female', rating: 5, comment: 'The sound of the ghungroo is so soothing! Takes me back to my childhood. Beautiful craftwork!', verified_purchase: true },
      { user_name: 'Sneha Reddy', user_email: 'sneha@example.com', user_gender: 'female', rating: 4, comment: 'Lovely payal! I wear it with my sarees and salwar suits. The bells are not too loud, just perfect.', verified_purchase: true },
      { user_name: 'Fatima Z', user_email: 'fatima@example.com', user_gender: 'female', rating: 5, comment: 'Got matching pair for both ankles! They look amazing with my lehenga. Great quality silver plating.', verified_purchase: true }
    ]
  }
];

async function addAllProducts() {
  console.log('=== Adding 10 Products to Luxe & Lush ===\n');
  let successCount = 0;

  for (let i = 0; i < products.length; i++) {
    const { product, variants, reviews } = products[i];
    console.log(`[${i + 1}/${products.length}] Adding "${product.name}" (${product.category})...`);

    // Insert product
    const prodRes = await fetch(`${SUPABASE_URL}/rest/v1/products`, {
      method: 'POST', headers,
      body: JSON.stringify(product)
    });
    if (!prodRes.ok) {
      console.error(`  ❌ Failed:`, await prodRes.text());
      continue;
    }
    const [prod] = await prodRes.json();

    // Insert variants
    const varData = variants.map(v => ({ ...v, product_id: prod.id }));
    const varRes = await fetch(`${SUPABASE_URL}/rest/v1/product_variants`, {
      method: 'POST', headers,
      body: JSON.stringify(varData)
    });
    if (!varRes.ok) {
      console.error(`  ❌ Variants failed:`, await varRes.text());
    }

    // Insert reviews
    const revData = reviews.map(r => ({ ...r, product_id: prod.id }));
    const revRes = await fetch(`${SUPABASE_URL}/rest/v1/product_reviews`, {
      method: 'POST', headers,
      body: JSON.stringify(revData)
    });
    if (!revRes.ok) {
      console.error(`  ❌ Reviews failed:`, await revRes.text());
    }

    console.log(`  ✅ Done! (${variants.length} variants, ${reviews.length} reviews)`);
    successCount++;
  }

  console.log(`\n=== Finished! ${successCount}/${products.length} products added successfully ===`);
  console.log('Refresh your website to see all products!');
}

addAllProducts().catch(console.error);

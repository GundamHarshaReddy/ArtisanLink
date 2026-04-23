const SUPABASE_URL = 'https://cjtxdepikvsasibvilxa.supabase.co';
const SERVICE_ROLE_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImNqdHhkZXBpa3ZzYXNpYnZpbHhhIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc3NTYxNDAxMywiZXhwIjoyMDkxMTkwMDEzfQ.ysMgj33q4P73KSYOoL-ZRQVGAwi2c3qoucsilsgwTZo';

const headers = {
  'apikey': SERVICE_ROLE_KEY,
  'Authorization': `Bearer ${SERVICE_ROLE_KEY}`,
  'Content-Type': 'application/json',
  'Prefer': 'return=representation'
};

async function addProduct() {
  console.log('=== Adding Test Bangle Product (₹1) ===\n');

  // Step 1: Insert the product
  console.log('Step 1: Creating product...');
  const productRes = await fetch(`${SUPABASE_URL}/rest/v1/products`, {
    method: 'POST',
    headers,
    body: JSON.stringify({
      name: 'Golden Rose Bangle',
      description: 'Elegant gold-plated bangle with intricate rose patterns, perfect for special occasions and daily wear.',
      detailed_description: 'This exquisite bangle features hand-crafted rose motifs in 18K gold plating over premium brass. The adjustable design ensures a comfortable fit while maintaining its elegant appearance. Each piece is carefully inspected for quality and comes in a beautiful gift box. Perfect for weddings, parties, festivals, and everyday elegance.',
      base_price: 1,
      category: 'bangles',
      sizes: ['2.2', '2.4', '2.6', '2.8'],
      materials: ['18K Gold Plated', 'Premium Brass', 'Anti-Tarnish Coating'],
      features: ['Adjustable Size', 'Lightweight', 'Tarnish Resistant', 'Hypoallergenic', 'Gift Box Included'],
      care_instructions: 'Clean gently with a soft dry cloth. Avoid contact with water, perfume, and chemicals. Store in the provided box when not wearing.',
      is_featured: true,
      tags: ['bangles', 'gold', 'traditional', 'wedding', 'elegant', 'rose', 'gift'],
      average_rating: 4.5,
      total_reviews: 3
    })
  });

  if (!productRes.ok) {
    const err = await productRes.text();
    console.error('Failed to create product:', err);
    return;
  }

  const [product] = await productRes.json();
  console.log(`Product created! ID: ${product.id}\n`);

  // Step 2: Insert variants (colors)
  console.log('Step 2: Adding color variants...');
  const variantsRes = await fetch(`${SUPABASE_URL}/rest/v1/product_variants`, {
    method: 'POST',
    headers,
    body: JSON.stringify([
      {
        product_id: product.id,
        color: 'Rose Gold',
        color_code: '#E8B4B8',
        images: [
          'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=600',
          'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=600'
        ],
        stock: 25,
        price_adjustment: 0
      },
      {
        product_id: product.id,
        color: 'Classic Gold',
        color_code: '#FFD700',
        images: [
          'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=600',
          'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=600'
        ],
        stock: 20,
        price_adjustment: 0
      },
      {
        product_id: product.id,
        color: 'Antique Gold',
        color_code: '#CD9B1D',
        images: [
          'https://images.unsplash.com/photo-1573408301185-9146fe634ad0?w=600',
          'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=600'
        ],
        stock: 15,
        price_adjustment: 0
      }
    ])
  });

  if (!variantsRes.ok) {
    const err = await variantsRes.text();
    console.error('Failed to create variants:', err);
    return;
  }
  const variants = await variantsRes.json();
  console.log(`Added ${variants.length} color variants!\n`);

  // Step 3: Insert reviews
  console.log('Step 3: Adding customer reviews...');
  const reviewsRes = await fetch(`${SUPABASE_URL}/rest/v1/product_reviews`, {
    method: 'POST',
    headers,
    body: JSON.stringify([
      {
        product_id: product.id,
        user_name: 'Priya Sharma',
        user_email: 'priya@example.com',
        user_phone: '9876543210',
        user_gender: 'female',
        rating: 5,
        comment: 'Absolutely stunning bangle! The rose pattern is incredibly detailed and the gold plating looks premium. Got so many compliments at my cousin\'s wedding. Highly recommend!',
        verified_purchase: true
      },
      {
        product_id: product.id,
        user_name: 'Meera Patel',
        user_email: 'meera@example.com',
        user_phone: '9876543211',
        user_gender: 'female',
        rating: 4,
        comment: 'Beautiful design and excellent craftsmanship. The adjustable feature is very convenient. Only giving 4 stars because I wish it came in a slightly larger size option.',
        verified_purchase: true
      },
      {
        product_id: product.id,
        user_name: 'Kavya Reddy',
        user_email: 'kavya@example.com',
        user_phone: '9876543212',
        user_gender: 'female',
        rating: 5,
        comment: 'Perfect for daily wear! It\'s lightweight yet looks so elegant. The anti-tarnish coating really works - I\'ve been wearing it for weeks and it still shines. Amazing value for money!',
        verified_purchase: true
      }
    ])
  });

  if (!reviewsRes.ok) {
    const err = await reviewsRes.text();
    console.error('Failed to create reviews:', err);
    return;
  }
  const reviews = await reviewsRes.json();
  console.log(`Added ${reviews.length} customer reviews!\n`);

  console.log('=== Product Added Successfully! ===');
  console.log(`Name: ${product.name}`);
  console.log(`Price: ₹${product.base_price}`);
  console.log(`Category: ${product.category}`);
  console.log(`Variants: ${variants.length} colors`);
  console.log(`Reviews: ${reviews.length} reviews`);
  console.log(`Featured: ${product.is_featured}`);
  console.log('\nRefresh your website to see the product!');
}

addProduct().catch(console.error);

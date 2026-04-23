const url = 'https://cjtxdepikvsasibvilxa.supabase.co/rest/v1/products?select=*';
const key = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImNqdHhkZXBpa3ZzYXNpYnZpbHhhIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc3NTYxNDAxMywiZXhwIjoyMDkxMTkwMDEzfQ.ysMgj33q4P73KSYOoL-ZRQVGAwi2c3qoucsilsgwTZo';

(async () => {
  try {
    console.log("=== Testing Supabase Connection ===");
    
    // Test 1: Check products table
    console.log("\n--- Test 1: Products Table ---");
    const prodRes = await fetch(url, {
      headers: { 'apikey': key, 'Authorization': `Bearer ${key}` }
    });
    if (!prodRes.ok) {
      const err = await prodRes.text();
      console.error("ERROR: Products table issue:", prodRes.status, err);
    } else {
      const products = await prodRes.json();
      console.log(`Found ${products.length} products.`);
      if (products.length > 0) {
        products.forEach(p => console.log(`  - ${p.name} (₹${p.base_price})`));
      } else {
        console.log("  Table exists but is EMPTY. You need to insert product data.");
      }
    }

    // Test 2: Check product_variants table
    console.log("\n--- Test 2: Product Variants Table ---");
    const varRes = await fetch('https://cjtxdepikvsasibvilxa.supabase.co/rest/v1/product_variants?select=*', {
      headers: { 'apikey': key, 'Authorization': `Bearer ${key}` }
    });
    if (!varRes.ok) {
      const err = await varRes.text();
      console.error("ERROR: Variants table issue:", varRes.status, err);
    } else {
      const variants = await varRes.json();
      console.log(`Found ${variants.length} variants.`);
    }

    // Test 3: Check product_reviews table
    console.log("\n--- Test 3: Product Reviews Table ---");
    const revRes = await fetch('https://cjtxdepikvsasibvilxa.supabase.co/rest/v1/product_reviews?select=*', {
      headers: { 'apikey': key, 'Authorization': `Bearer ${key}` }
    });
    if (!revRes.ok) {
      const err = await revRes.text();
      console.error("ERROR: Reviews table issue:", revRes.status, err);
    } else {
      const reviews = await revRes.json();
      console.log(`Found ${reviews.length} reviews.`);
    }

    // Test 4: Check Cashfree backend
    console.log("\n--- Test 4: Backend Health Check ---");
    try {
      const backendRes = await fetch('http://localhost:3001/');
      const backendData = await backendRes.json();
      console.log("Backend status:", backendData.status);
      console.log("Environment:", backendData.environment);
      console.log("Has credentials:", backendData.hasCredentials);
    } catch (e) {
      console.error("ERROR: Backend not reachable at localhost:3001");
    }

    // Test 5: Test Cashfree payment creation
    console.log("\n--- Test 5: Cashfree Payment Test ---");
    try {
      const payRes = await fetch('http://localhost:3001/api/payment', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          order_amount: 100,
          customer_id: 'CUST_TEST',
          customer_name: 'Test User',
          customer_email: 'test@example.com',
          customer_phone: '9999999999',
          return_url: 'https://luxeandlush.vercel.app/payment/success'
        })
      });
      const payData = await payRes.json();
      if (payData.success) {
        console.log("Payment order created successfully!");
        console.log("Order ID:", payData.data?.order_id);
        console.log("Payment Session ID:", payData.data?.payment_session_id ? "Present" : "MISSING");
      } else {
        console.error("Payment creation FAILED:", payData.message);
      }
    } catch (e) {
      console.error("ERROR: Could not reach payment endpoint:", e.message);
    }

    console.log("\n=== Tests Complete ===");
  } catch (error) {
    console.error("Fatal error:", error);
  }
})();

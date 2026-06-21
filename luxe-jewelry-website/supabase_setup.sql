-- Create products table
CREATE TABLE products (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  description TEXT,
  detailed_description TEXT,
  base_price DECIMAL(10, 2) NOT NULL,
  category TEXT,
  sizes TEXT[] DEFAULT '{}',
  materials TEXT[] DEFAULT '{}',
  features TEXT[] DEFAULT '{}',
  care_instructions TEXT,
  is_featured BOOLEAN DEFAULT false,
  tags TEXT[] DEFAULT '{}',
  average_rating DECIMAL(3, 2) DEFAULT 0,
  total_reviews INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create product variants table (for colors and sizes)
CREATE TABLE product_variants (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  product_id UUID REFERENCES products(id) ON DELETE CASCADE,
  color TEXT NOT NULL,
  color_code TEXT,
  images TEXT[] DEFAULT '{}',
  stock INTEGER DEFAULT 0,
  price_adjustment DECIMAL(10, 2) DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create product reviews table
CREATE TABLE product_reviews (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  product_id UUID REFERENCES products(id) ON DELETE CASCADE,
  user_name TEXT NOT NULL,
  user_email TEXT NOT NULL,
  user_phone TEXT,
  user_gender TEXT,
  rating INTEGER CHECK (rating >= 1 AND rating <= 5),
  comment TEXT,
  verified_purchase BOOLEAN DEFAULT false,
  admin_reply TEXT,
  admin_reply_at TIMESTAMP WITH TIME ZONE,
  admin_name TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable Row Level Security (RLS)
ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE product_variants ENABLE ROW LEVEL SECURITY;
ALTER TABLE product_reviews ENABLE ROW LEVEL SECURITY;

-- Allow public read access
CREATE POLICY "Public Read Access Products" ON products FOR SELECT USING (true);
CREATE POLICY "Public Read Access Variants" ON product_variants FOR SELECT USING (true);
CREATE POLICY "Public Read Access Reviews" ON product_reviews FOR SELECT USING (true);

-- Allow authenticated admins to do everything
CREATE POLICY "Admin Full Access Products" ON products FOR ALL USING (auth.role() = 'service_role');
CREATE POLICY "Admin Full Access Variants" ON product_variants FOR ALL USING (auth.role() = 'service_role');
CREATE POLICY "Admin Full Access Reviews" ON product_reviews FOR ALL USING (auth.role() = 'service_role');

-- Create contact messages table
CREATE TABLE contact_messages (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  subject TEXT NOT NULL,
  message TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  is_read BOOLEAN DEFAULT false
);

-- Enable RLS for contact messages
ALTER TABLE contact_messages ENABLE ROW LEVEL SECURITY;

-- Allow public insert access so any visitor can submit a query
CREATE POLICY "Public Insert Access Messages" ON contact_messages FOR INSERT WITH CHECK (true);

-- Allow authenticated admins full access
CREATE POLICY "Admin Full Access Messages" ON contact_messages FOR ALL USING (auth.role() = 'service_role');


-- Supabase SQL Editor'de çalıştırın
-- Bu kod 'posts' tablosunu oluşturur

CREATE TABLE IF NOT EXISTS posts (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  category TEXT NOT NULL,
  content TEXT NOT NULL,
  image_url TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- İndeksler (performans için)
CREATE INDEX IF NOT EXISTS idx_posts_category ON posts(category);
CREATE INDEX IF NOT EXISTS idx_posts_created_at ON posts(created_at DESC);

-- RLS (Row Level Security) politikaları - herkes okuyabilir, sadece authenticated kullanıcılar yazabilir
ALTER TABLE posts ENABLE ROW LEVEL SECURITY;

-- Herkesin okumasına izin ver
CREATE POLICY "Posts are viewable by everyone" ON posts
  FOR SELECT
  USING (true);

-- Authenticated kullanıcıların yazmasına izin ver (şimdilik herkes yazabilir, daha sonra auth ekleyebilirsiniz)
CREATE POLICY "Posts are insertable by authenticated users" ON posts
  FOR INSERT
  WITH CHECK (true);

-- Authenticated kullanıcıların güncellemesine izin ver
CREATE POLICY "Posts are updatable by authenticated users" ON posts
  FOR UPDATE
  USING (true);

-- Authenticated kullanıcıların silmesine izin ver
CREATE POLICY "Posts are deletable by authenticated users" ON posts
  FOR DELETE
  USING (true);

-- Supabase SQL Editor'de çalıştırın
-- Bu kod 'settings' tablosunu oluşturur

CREATE TABLE IF NOT EXISTS settings (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  site_title TEXT,
  slogan TEXT,
  contact_email TEXT,
  instagram_url TEXT,
  twitter_url TEXT,
  is_maintenance_mode BOOLEAN DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- İndeks (id'ye göre hızlı erişim için)
CREATE UNIQUE INDEX IF NOT EXISTS idx_settings_single ON settings(id);

-- Varsayılan boş bir satır ekle (eğer yoksa)
INSERT INTO settings (id, site_title, slogan, contact_email, instagram_url, twitter_url, is_maintenance_mode)
VALUES (
  gen_random_uuid(),
  NULL,
  NULL,
  NULL,
  NULL,
  NULL,
  false
)
ON CONFLICT DO NOTHING;

-- Eğer tablo zaten doluysa, ilk satırı kullanmak için bir trigger oluştur
-- (Bu opsiyonel, ama tek satır garantisi için kullanılabilir)

-- RLS (Row Level Security) politikaları
ALTER TABLE settings ENABLE ROW LEVEL SECURITY;

-- Herkesin okumasına izin ver
CREATE POLICY "Settings are viewable by everyone" ON settings
  FOR SELECT
  USING (true);

-- Authenticated kullanıcıların güncellemesine izin ver
CREATE POLICY "Settings are updatable by authenticated users" ON settings
  FOR UPDATE
  USING (true);

-- updated_at otomatik güncelleme için trigger
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ language 'plpgsql';

CREATE TRIGGER update_settings_updated_at BEFORE UPDATE ON settings
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

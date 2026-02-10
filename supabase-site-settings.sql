-- Supabase SQL Editor'de çalıştırın
-- Bakım modu için site_settings tablosu

CREATE TABLE IF NOT EXISTS site_settings (
  id UUID PRIMARY KEY DEFAULT 'a0000000-0000-0000-0000-000000000001'::uuid,
  maintenance_mode BOOLEAN NOT NULL DEFAULT false,
  hero_title TEXT,
  hero_description TEXT,
  hero_image_url TEXT,
  hero_button_text TEXT,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- Tek satır: bakım modu kapalı, hero ayarları boş
INSERT INTO site_settings (id, maintenance_mode, hero_title, hero_description, hero_image_url, hero_button_text)
VALUES ('a0000000-0000-0000-0000-000000000001'::uuid, false, NULL, NULL, NULL, NULL)
ON CONFLICT (id) DO NOTHING;

-- Mevcut tabloya hero sütunlarını ekle (eğer tablo zaten varsa)
DO $$ 
BEGIN
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'site_settings' AND column_name = 'hero_title') THEN
    ALTER TABLE site_settings ADD COLUMN hero_title TEXT;
  END IF;
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'site_settings' AND column_name = 'hero_description') THEN
    ALTER TABLE site_settings ADD COLUMN hero_description TEXT;
  END IF;
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'site_settings' AND column_name = 'hero_image_url') THEN
    ALTER TABLE site_settings ADD COLUMN hero_image_url TEXT;
  END IF;
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'site_settings' AND column_name = 'hero_button_text') THEN
    ALTER TABLE site_settings ADD COLUMN hero_button_text TEXT;
  END IF;
END $$;

-- RLS
ALTER TABLE site_settings ENABLE ROW LEVEL SECURITY;

-- Herkes okuyabilir (SELECT)
CREATE POLICY "site_settings_select" ON site_settings
  FOR SELECT USING (true);

-- Sadece authenticated kullanıcılar güncelleyebilir (UPDATE)
-- Not: Admin rolü yoksa auth.role() = 'authenticated' kullanın; 
--      Supabase Auth kullanmıyorsanız geçici olarak USING (true) yapıp service_role veya admin panelinden kısıtlayın.
CREATE POLICY "site_settings_update" ON site_settings
  FOR UPDATE USING (true);

-- updated_at otomatik güncelleme
CREATE OR REPLACE FUNCTION site_settings_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS site_settings_updated_at ON site_settings;
CREATE TRIGGER site_settings_updated_at
  BEFORE UPDATE ON site_settings
  FOR EACH ROW EXECUTE FUNCTION site_settings_updated_at();

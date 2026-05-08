-- Leena Guard Database Schema
-- Sistema de reconocimiento de mecheros (ladrones) y detección de armas

-- Tabla de personas sospechosas/mecheros registrados
CREATE TABLE IF NOT EXISTS shoplifters (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  first_name TEXT,
  last_name TEXT,
  alias TEXT,
  description TEXT,
  danger_level TEXT CHECK (danger_level IN ('low', 'medium', 'high', 'critical')) DEFAULT 'medium',
  status TEXT CHECK (status IN ('active', 'inactive', 'arrested')) DEFAULT 'active',
  face_image_url TEXT,
  aws_face_id TEXT, -- ID de AWS Rekognition para búsqueda facial
  incidents_count INTEGER DEFAULT 0,
  last_seen_at TIMESTAMPTZ,
  last_seen_location TEXT,
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Tabla de incidentes/detecciones
CREATE TABLE IF NOT EXISTS guard_incidents (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  incident_type TEXT CHECK (incident_type IN ('shoplifter_detected', 'weapon_detected', 'suspicious_behavior', 'theft_attempt')) NOT NULL,
  shoplifter_id UUID REFERENCES shoplifters(id) ON DELETE SET NULL,
  branch_id TEXT NOT NULL,
  branch_name TEXT,
  camera_id TEXT,
  camera_location TEXT,
  confidence_score DECIMAL(5,2), -- Porcentaje de confianza de AWS Rekognition
  image_url TEXT, -- Captura del momento de detección
  video_clip_url TEXT,
  weapon_type TEXT, -- Si es detección de arma: gun, knife, etc.
  status TEXT CHECK (status IN ('pending', 'reviewed', 'false_positive', 'confirmed', 'resolved')) DEFAULT 'pending',
  reviewed_by TEXT,
  reviewed_at TIMESTAMPTZ,
  notes TEXT,
  detected_at TIMESTAMPTZ DEFAULT NOW(),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Tabla de alertas enviadas
CREATE TABLE IF NOT EXISTS guard_alerts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  incident_id UUID REFERENCES guard_incidents(id) ON DELETE CASCADE,
  alert_type TEXT CHECK (alert_type IN ('push', 'email', 'sms', 'in_app')) NOT NULL,
  recipient TEXT NOT NULL,
  message TEXT,
  sent_at TIMESTAMPTZ DEFAULT NOW(),
  read_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Tabla de configuración de sucursales para Leena Guard
CREATE TABLE IF NOT EXISTS guard_branch_settings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  branch_id TEXT UNIQUE NOT NULL,
  branch_name TEXT NOT NULL,
  is_guard_enabled BOOLEAN DEFAULT true,
  shoplifter_detection_enabled BOOLEAN DEFAULT true,
  weapon_detection_enabled BOOLEAN DEFAULT true,
  alert_on_detection BOOLEAN DEFAULT true,
  confidence_threshold DECIMAL(5,2) DEFAULT 80.00, -- Umbral mínimo de confianza
  alert_emails TEXT[], -- Array de emails para alertas
  alert_phones TEXT[], -- Array de teléfonos para SMS
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Índices para mejor rendimiento
CREATE INDEX IF NOT EXISTS idx_shoplifters_status ON shoplifters(status);
CREATE INDEX IF NOT EXISTS idx_shoplifters_danger_level ON shoplifters(danger_level);
CREATE INDEX IF NOT EXISTS idx_shoplifters_aws_face_id ON shoplifters(aws_face_id);
CREATE INDEX IF NOT EXISTS idx_incidents_type ON guard_incidents(incident_type);
CREATE INDEX IF NOT EXISTS idx_incidents_branch ON guard_incidents(branch_id);
CREATE INDEX IF NOT EXISTS idx_incidents_status ON guard_incidents(status);
CREATE INDEX IF NOT EXISTS idx_incidents_detected_at ON guard_incidents(detected_at);
CREATE INDEX IF NOT EXISTS idx_alerts_incident ON guard_alerts(incident_id);

-- Función para actualizar updated_at automáticamente
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Triggers para updated_at
DROP TRIGGER IF EXISTS update_shoplifters_updated_at ON shoplifters;
CREATE TRIGGER update_shoplifters_updated_at
    BEFORE UPDATE ON shoplifters
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS update_guard_branch_settings_updated_at ON guard_branch_settings;
CREATE TRIGGER update_guard_branch_settings_updated_at
    BEFORE UPDATE ON guard_branch_settings
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

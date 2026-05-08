-- Tabla de perfiles de usuario
CREATE TABLE IF NOT EXISTS user_profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT NOT NULL,
  full_name TEXT,
  company_name TEXT,
  avatar_url TEXT,
  subscription_plan TEXT DEFAULT 'free' CHECK (subscription_plan IN ('free', 'basic', 'pro', 'enterprise')),
  subscription_status TEXT DEFAULT 'active' CHECK (subscription_status IN ('active', 'inactive', 'cancelled', 'past_due')),
  subscription_expires_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Tabla de sucursales
CREATE TABLE IF NOT EXISTS branches (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  branch_id TEXT NOT NULL, -- ID personalizado que ingresa el usuario
  name TEXT NOT NULL,
  address TEXT,
  city TEXT,
  country TEXT DEFAULT 'México',
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(user_id, branch_id) -- Un usuario no puede tener IDs duplicados
);

-- Tabla de cámaras
CREATE TABLE IF NOT EXISTS cameras (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  branch_id UUID NOT NULL REFERENCES branches(id) ON DELETE CASCADE,
  camera_id TEXT NOT NULL, -- ID de la cámara (puede ser MAC, serial, etc.)
  name TEXT NOT NULL,
  location TEXT, -- Ubicación dentro de la sucursal (entrada, caja, pasillo 1, etc.)
  camera_type TEXT DEFAULT 'ip' CHECK (camera_type IN ('ip', 'usb', 'rtsp', 'onvif')),
  stream_url TEXT,
  is_active BOOLEAN DEFAULT true,
  last_heartbeat TIMESTAMPTZ, -- Último ping de la cámara
  status TEXT DEFAULT 'offline' CHECK (status IN ('online', 'offline', 'error', 'maintenance')),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(branch_id, camera_id)
);

-- Índices para mejor rendimiento
CREATE INDEX IF NOT EXISTS idx_branches_user_id ON branches(user_id);
CREATE INDEX IF NOT EXISTS idx_cameras_branch_id ON cameras(branch_id);
CREATE INDEX IF NOT EXISTS idx_cameras_status ON cameras(status);

-- Habilitar RLS
ALTER TABLE user_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE branches ENABLE ROW LEVEL SECURITY;
ALTER TABLE cameras ENABLE ROW LEVEL SECURITY;

-- Políticas RLS para user_profiles
CREATE POLICY "Users can view own profile" ON user_profiles
  FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Users can update own profile" ON user_profiles
  FOR UPDATE USING (auth.uid() = id);

CREATE POLICY "Users can insert own profile" ON user_profiles
  FOR INSERT WITH CHECK (auth.uid() = id);

-- Políticas RLS para branches
CREATE POLICY "Users can view own branches" ON branches
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own branches" ON branches
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own branches" ON branches
  FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Users can delete own branches" ON branches
  FOR DELETE USING (auth.uid() = user_id);

-- Políticas RLS para cameras (a través de branches)
CREATE POLICY "Users can view cameras of own branches" ON cameras
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM branches 
      WHERE branches.id = cameras.branch_id 
      AND branches.user_id = auth.uid()
    )
  );

CREATE POLICY "Users can insert cameras to own branches" ON cameras
  FOR INSERT WITH CHECK (
    EXISTS (
      SELECT 1 FROM branches 
      WHERE branches.id = cameras.branch_id 
      AND branches.user_id = auth.uid()
    )
  );

CREATE POLICY "Users can update cameras of own branches" ON cameras
  FOR UPDATE USING (
    EXISTS (
      SELECT 1 FROM branches 
      WHERE branches.id = cameras.branch_id 
      AND branches.user_id = auth.uid()
    )
  );

CREATE POLICY "Users can delete cameras of own branches" ON cameras
  FOR DELETE USING (
    EXISTS (
      SELECT 1 FROM branches 
      WHERE branches.id = cameras.branch_id 
      AND branches.user_id = auth.uid()
    )
  );

-- Trigger para actualizar updated_at
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS update_user_profiles_updated_at ON user_profiles;
CREATE TRIGGER update_user_profiles_updated_at
  BEFORE UPDATE ON user_profiles
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS update_branches_updated_at ON branches;
CREATE TRIGGER update_branches_updated_at
  BEFORE UPDATE ON branches
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS update_cameras_updated_at ON cameras;
CREATE TRIGGER update_cameras_updated_at
  BEFORE UPDATE ON cameras
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Trigger para crear perfil automáticamente cuando se registra un usuario
CREATE OR REPLACE FUNCTION handle_new_user()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  INSERT INTO user_profiles (id, email, full_name)
  VALUES (
    NEW.id,
    NEW.email,
    COALESCE(NEW.raw_user_meta_data ->> 'full_name', NULL)
  )
  ON CONFLICT (id) DO NOTHING;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW
  EXECUTE FUNCTION handle_new_user();

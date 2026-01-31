CREATE TABLE user (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  email TEXT UNIQUE NOT NULL,
  password TEXT NOT NULL, 
  role TEXT CHECK (role IN ('customer', 'owner', 'driver')) NOT NULL,
  created_at TIMESTAMP DEFAULT NOW()
)
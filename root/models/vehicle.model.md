CREATE TABLE vehicles (
   id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
   owner_id UUID NOT NULL, 
   driver_id UUID,
   rate_per_km NUMERIC NOT NULL,
  allowed_passengers INTEGER NOT NULL,
  isAvailable BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP DEFAULT NOW()

  CONSTRAINT fk_owner FOREIGN KEY (owner_id) REFERENCES user(id) ON DELETE CASCADE, 

  CONSTRAINT fk_driver FOREIGN KEY (driver_id) REFERENCES user(id) ON DELETE SET NULL
  
                                                          
);
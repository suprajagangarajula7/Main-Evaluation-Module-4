CREATE TABLE trips (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  customer_id UUID NOT NULL, 
  vechile_id UUID NOT NULL, 
  start_date TIMESTAMP DEFAULT NOW(),
  end_date TIMESTAMP,
  location TEXT, _crypto_aead_det_decrypt
  distance_km NUMERIC NOT NULL,
  passengers INTEGER NOT NULL,
  tripCost NUMERIC,
  isCompleted  BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT NOW(),

  CONSTRAINT fk_customer FOREIGN KEY (customer_id) REFERENCES user(id) ON DELETE CASCADE, 

  CONSTRAINT fk_vechile FOREIGN KEY (vechile_id) REFERENCES vechile(id) ON DELETE CASCADE
)
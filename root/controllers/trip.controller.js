const supabase= require("../configs/supabase");

exports.createTrip = async(req, res)=>{
    const{customer_id, vehicle_id, passengers,distance_km }= req.body;
    
     const{data: vechile}= await supabase.from("vehicles").select("*").eq("id", vehicle_id).single();
    if (!vechile.isAvailable) return res.status(400).json({error: "Vehicle not found"});
    
    if (passengers>vechile.allowed_passengers)
         return res.status(400).json({error: "Passangers limit exceeded"});

  await supabase.from("trips").insert([{customer_id, vehicle_id, passengers,distance_km }])
   const{error}= await supabase.from("vehicles").update({driver_id}).eq("id", vehicle_id);
    
  res.status(201).json({message: "Trip created successfully"});
    
}

exports.endTrip = async(req, res)=>{
    const{tripId}= req.params;
    
     const{data: trip}= await supabase.from("trips").select("*, vehicles( rate_per_km)").eq("id", tripId).single();
   
     const tripCost = trip.distance_km* trip.vechiles.rate_per_km;

  await supabase.from("trips").update([{isCompleted: true, tripCost}]).eq("id", tripId) ;

  await supabase.from("trips").update([{isAvailable: true}]).eq("id", trip.vechile_id) ;

  res.json({message: "Trip ended successfully"})

  
}

const supabase= require("../configs/supabase");

exports.addVechile = async(req, res)=>{
    const{owner_id, rate_per_km, allowed_passengers}= req.body;
    
     const{error}= await supabase.from("vehicles").insert([{owner_id, rate_per_km, allowed_passengers, isAvailable:true  }])
    if (error) return res.status(400).json({error: error.message});
    
  res.status(201).json({message: "Vechile added successfully"});
    
}

exports.assignDriver = async(req, res)=>{
    const{vehicle_id}= req.params;
    const{driver_id}= req.body;
    
     const{error}= await supabase.from("vehicles").update({driver_id}).eq("id", vehicle_id);

    if (error) return res.status(400).json({error: error.message});
    
  res.json({message: "Driver assigned successfully"});  
}

exports.getVehicle = async(req, res)=>{
    const{vehicle_id}= req.params;
    
     const{data, error}= await supabase.from("vehicles").select("*").eq("id", vehicle_id).single();

    if (error) return res.status(400).json({error: error.message});
    
  res.json(data);  
}
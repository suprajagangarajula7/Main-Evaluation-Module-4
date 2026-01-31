const supabase= require("../configs/supabase");

exports.getAnalytics = async(req, res)=>{
     const customers = await supabase.from("user").select("id", {count:"exact"}).eq("role" , "customer")
    const owners = await supabase.from("user").select("id", {count:"exact"}).eq("role" , "owner")
    const drivers = await supabase.from("user").select("id", {count:"exact"}).eq("role" , "driver")
    const vehicles = await supabase.from("vehicles").select("id", {count:"exact"})
    const trips = await supabase.from("trips").select("id", {count:"exact"})

  res.json({
    totalCustomers: customers.count
    totalOwners: owners.count
    totaldrivers: drivers.count
    totalTrips: trips.count
    
  })
}
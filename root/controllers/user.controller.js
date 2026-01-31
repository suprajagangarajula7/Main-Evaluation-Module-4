const supabase= require("../configs/supabase");

exports.createUser = async(req, res)=>{
    const{name, email, password, role}= req.body;
    if (!name|| !email || !password || !role){
        return res.status(400).json({message: "All feilds requird"});
    }
     const{error}= await supabase.from("user").insert([{name, email, password, role}])
    if (error){
        return res.status(400).json({error: error.message});
    }
    
  res.status(201).json({message: "User created successfully"});
    
}
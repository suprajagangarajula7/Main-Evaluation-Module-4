const express = require("express");
require("dotenv").config();


const userRoutes= require("../Main-Evaluation-Module-4/root/routes/user.routes")
const vechileRoutes= require("../Main-Evaluation-Module-4/root/routes/user.routes")

const app=express();
app.use(express.json());
app.use(logger);

app.use("/users", userRoutes)
app.use("/vehicles", vechileRoutes);

app.listen(process.env.PORT, ()=>{
    console.log(`Server is running on port ${process.env.PORT}`)
})
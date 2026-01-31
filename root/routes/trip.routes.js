const express= require("express");
const {addVechile, assignDriver,getVehicle} = require("../controllers/vechile.controller");

const limiter= require("../middlewares/rateLimiter.middleware")

const router = express.Router();

router.post("/add", limiter, addVechile);
router.patch("/assign-driver/:vehicleId", assignDriver);
router.get("/:vehicleId", getVehicle);

module.exports= router; 

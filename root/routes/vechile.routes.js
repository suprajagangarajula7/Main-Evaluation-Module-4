const express= require("express");
const {createTrip, getTrip, updateTrip, endTrip} = require("../controllers/trip.controller");

const router = express.Router();

router.post("/create", limiter, addVechile);
router.patch("/:tripId", assignDriver);
router.get("/update/:tripId", getVehicle);
router.delete("/delete/:tripId", assignDriver);
router.patch("/end//:tripId", assignDriver);

module.exports= router; 

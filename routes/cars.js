import express from "express";
import Car from "../models/Car.js"

const router = express.Router();

router.get("/", async (req, res) => {
    const cars = await Car.find();
    res.json(cars)
});

router.post("/", async (req, res) => {
    const newCar = new Car(req.body);
    await newCar.save();
    res.json(newCar)
})

export default router;
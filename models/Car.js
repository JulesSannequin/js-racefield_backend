import mongoose from "mongoose";

const carSchema = new mongoose.Schema({
    marque: String,
    modele: String,
    annee: Number,
    kilometrage: Number,
    prix: Number,
    image: String,

});

const Car = mongoose.model("Car", carSchema);


export default Car;
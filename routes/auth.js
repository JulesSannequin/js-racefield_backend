import express from "express";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import User from "../models/User.js";
import dotenv from "dotenv"; 

dotenv.config(); 
 
const router = express.Router();
const JWT_SECRET = process.env.JWT_SECRET;

router.post("/register", async (req, res) => {
    const {name, email, password} = req.body;
    try {
        const hashedPassword = await bcrypt.hash(password, 10);
        const newUser = new User({name, email, password: hashedPassword});
        await newUser.save()
        res.json({message: "Utilisateur créé avec succés"})
    } catch (error) {
        res.status(400).json({error: "Erreur lors de l'inscription"})
    }
});
 
router.post("/login", async (req, res) => {
    const {email, password} = req.body;
    try {
        const user = await User.findOne({email});
        if(!user) return res.status(400).json({error: "Utilisateur introuvable"});

        const isValid = await bcrypt.compare(password, user.password)
        if(!isValid) return res.status(400).json({error: "Mot de passe incorrect"});

        const token = jwt.sign({userId: user._id, role : user.role}, process.env.JWT_SECRET, {
            expiresIn:"1d"
        });
        res.json({token, user: {id: user._id, name: user.name, role: user.role}})
    } catch (error) {
        res.status(500).json({error : "Erreur du serveur"})
    }
})

export default router
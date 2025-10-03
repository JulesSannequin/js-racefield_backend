import express from "express";
import ClientRequest from "../models/ClientRequest.js";
import { authMiddleware } from "../middleware/auth.js";

const router = express.Router();

router.post("/", authMiddleware, async (req, res) => {
    try {
        const newRequest = new ClientRequest({
            ...req.body,
            userId: req.user.id
        });
        await newRequest.save();
        res.json({ message: "✅ Demande enregistrée avec succès", request: newRequest})
    } catch (error) {
        res.status(400).json({error: error.message})
    }
});

router.get("/me", authMiddleware, async (req, res) => {
  try {
    const requests = await ClientRequest.find({ userId: req.user.userid }).sort({ date: -1 });
    res.json(requests);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.post("/:id/messages", authMiddleware, async (req, res) => {
  try {
    const {text} = req.body;
    const request = await ClientRequest.findById(req.params.id)
    if(!request) return res.status(404).json({error: "Demande introuvable"})

      request.messages.push({
        sender: req.user.role === "admin" ? "admin" : "user"
      })

      await request.save();
      res.json(request)
  } catch (error) {
    res.status(500).json({error: error.message})
  }
})

export default router;
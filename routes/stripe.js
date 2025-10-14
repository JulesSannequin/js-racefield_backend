import express from "express";
import Stripe from "stripe";
import dotenv from "dotenv";

dotenv.config();

const router = express.Router();

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY)

router.post("/create-checkout-session", async (req, res) => {
    try {
        const { track, name, email, date} = req.body;

        const session = await stripe.checkout.sessions.create({
              payment_method_types: ["card"],
      mode: "payment",
      line_items: [
        {
          price_data: {
            currency: "eur",
            product_data: {
              name: `Réservation TrackDay - ${track}`,
              description: `Pilote : ${name} - Date : ${date}`,
            },
            unit_amount: 19900, // 199.00 € en centimes
          },
          quantity: 1,
        },
      ],
      customer_email: email,
      success_url: `${process.env.FRONTEND_URL}/success`,
      cancel_url: `${process.env.FRONTEND_URL}/cancel`,
        });

        res.json({url : session.url})
    } catch (err) {
            console.error("Erreur Stripe:", err);
            res.status(500).json({ error: "Erreur lors de la création de la session Stripe" });
    }
})

export default router;
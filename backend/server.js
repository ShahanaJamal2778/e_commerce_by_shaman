import express from "express";
import Stripe from "stripe";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

app.use(cors());
app.use(express.json());

app.post("/create-checkout-session", async (req, res) => {
  const { cartItems } = req.body;

 const line_items = cartItems.map(item => ({
  price_data: {
    currency: "usd",
    product_data: {
      name: item.title,
      images: [item.img || "https://via.placeholder.com/150"], // fallback image
    },
    unit_amount: Math.round((item.price || 1) * 100), // fallback price 1 USD
  },
  quantity: item.quantity || 1,
}));


 const session = await stripe.checkout.sessions.create({
  payment_method_types: ["card"],
  line_items,
  mode: "payment",
  success_url: "http://localhost:5173/success",
  cancel_url: "http://localhost:5173/cancel",
});

// send the hosted checkout URL instead of just session.id
res.json({ url: session.url });

});

app.listen(process.env.PORT || 5000, () =>
  console.log(`Server running on port ${process.env.PORT || 5000}`)
);

import { NextResponse } from "next/server";
import Stripe from "stripe";

export async function POST(request: Request) {
  if (!process.env.STRIPE_SECRET_KEY) return NextResponse.json({ error: "Stripe ist noch nicht konfiguriert." }, { status: 503 });
  const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);
  const base = process.env.NEXT_PUBLIC_SITE_URL || new URL(request.url).origin;
  const session = await stripe.checkout.sessions.create({
    mode: "payment",
    success_url: `${base}/konto?zahlung=erfolgreich`,
    cancel_url: `${base}/checkout?zahlung=abgebrochen`,
    line_items: [
      {
        quantity: 1,
        price_data: {
          currency: "eur",
          unit_amount: 18900,
          product_data: { name: "Chunky Gems Bestellung" }
        }
      }
    ]
  });
  return NextResponse.redirect(session.url!, 303);
}

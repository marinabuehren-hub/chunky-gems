import { NextResponse } from "next/server";
import { sendMail } from "@/lib/email";
import { customOrderSchema } from "@/lib/validation";

export async function POST(request: Request) {
  const form = Object.fromEntries(await request.formData());
  const result = customOrderSchema.safeParse(form);
  if (!result.success) return NextResponse.json({ error: "Bitte prüfe deine Anfrage." }, { status: 400 });

  await sendMail(
    `Sonderanfertigung von ${result.data.name}`,
    `<h1>Sonderanfertigung</h1><p>${result.data.description}</p><p>Budget: ${result.data.budget}</p><p>Termin: ${result.data.preferredDate || "-"}</p>`,
    result.data.email
  );
  return NextResponse.redirect(new URL("/individuelle-anfertigungen?gesendet=1", request.url), 303);
}

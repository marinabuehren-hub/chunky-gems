import { NextResponse } from "next/server";
import { sendMail } from "@/lib/email";
import { contactSchema } from "@/lib/validation";

export async function POST(request: Request) {
  const form = Object.fromEntries(await request.formData());
  const result = contactSchema.safeParse(form);
  if (!result.success) return NextResponse.json({ error: "Bitte prüfe deine Eingaben." }, { status: 400 });

  await sendMail(
    `Kontaktanfrage von ${result.data.name}`,
    `<h1>Kontaktanfrage</h1><p>${result.data.message}</p><p>${result.data.email}</p>`,
    result.data.email
  );
  return NextResponse.redirect(new URL("/kontakt?gesendet=1", request.url), 303);
}

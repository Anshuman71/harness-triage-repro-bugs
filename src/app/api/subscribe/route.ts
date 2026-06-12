import { validateSubscriberEmail } from "@/lib/subscribers";

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const email = typeof body?.email === "string" ? body.email : "";
  const result = validateSubscriberEmail(email);

  if (!result.ok) {
    return Response.json(result, { status: 400 });
  }

  return Response.json({
    ok: true,
    email: result.email,
    message: "Subscription saved."
  });
}

import { NextResponse } from "next/server";

interface ContactPayload {
  name?: string;
  company?: string;
  email?: string;
  phone?: string;
  product?: string;
  message?: string;
  website?: string; // Honeypot field
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as ContactPayload;

    // Silently accept bot submissions caught by the honeypot
    if (body.website && body.website.trim().length > 0) {
      return NextResponse.json({ ok: true, message: "Thank you!" }, { status: 200 });
    }

    const name = body.name?.trim() ?? "";
    const email = body.email?.trim() ?? "";
    const phone = body.phone?.trim() ?? "";
    const message = body.message?.trim() ?? "";

    if (name.length < 2) {
      return NextResponse.json(
        { error: "Please provide your full name." },
        { status: 400 }
      );
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { error: "Please provide a valid email address." },
        { status: 400 }
      );
    }

    if (phone.length < 7) {
      return NextResponse.json(
        { error: "Please provide a valid phone number." },
        { status: 400 }
      );
    }

    if (message.length < 10) {
      return NextResponse.json(
        { error: "Please provide a message of at least 10 characters." },
        { status: 400 }
      );
    }

    // Stub integration point: connect SMTP, Resend, or CRM webhook here.
    return NextResponse.json(
      {
        ok: true,
        message:
          "Thank you for contacting Frontlly Infotech. Our team in Thrissur will reply within 1 business day.",
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload." },
      { status: 400 }
    );
  }
}

import { randomUUID } from "crypto";
import { NextResponse } from "next/server";

import { prisma } from "@/lib/prisma";
import { checkRateLimit, getClientIp } from "@/lib/waitlist/rate-limit";
import { waitlistSignupSchema } from "@/lib/waitlist/schemas";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = waitlistSignupSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid request." }, { status: 400 });
    }

    const { email, source, website, utmSource, utmMedium, utmCampaign } = parsed.data;

    if (website) {
      return NextResponse.json({ ok: true, duplicate: false });
    }

    const ip = getClientIp(request);
    if (!checkRateLimit(`waitlist:${ip}`)) {
      return NextResponse.json({ error: "Too many requests. Try again later." }, { status: 429 });
    }

    const normalizedEmail = email.toLowerCase().trim();
    const existing = await prisma.waitlistSignup.findUnique({
      where: { email: normalizedEmail },
    });

    if (existing) {
      return NextResponse.json({
        ok: true,
        duplicate: true,
        message: "You're already on the list.",
        id: existing.id,
        profileToken: existing.profileToken,
      });
    }

    const signup = await prisma.waitlistSignup.create({
      data: {
        email: normalizedEmail,
        source,
        profileToken: randomUUID(),
        utmSource: utmSource || null,
        utmMedium: utmMedium || null,
        utmCampaign: utmCampaign || null,
      },
    });

    return NextResponse.json({
      ok: true,
      duplicate: false,
      id: signup.id,
      profileToken: signup.profileToken,
    });
  } catch (error) {
    console.error("[waitlist POST]", error);
    return NextResponse.json({ error: "Something went wrong." }, { status: 500 });
  }
}

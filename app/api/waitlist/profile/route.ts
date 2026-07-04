import { NextResponse } from "next/server";

import { prisma } from "@/lib/prisma";
import { waitlistProfileSchema } from "@/lib/waitlist/schemas";

export async function PATCH(request: Request) {
  try {
    const body = await request.json();
    const parsed = waitlistProfileSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid request." }, { status: 400 });
    }

    const {
      profileToken,
      name,
      niche,
      earningsBand,
      painPoint,
      referralSource,
      upworkUrl,
      skipped,
    } = parsed.data;

    const signup = await prisma.waitlistSignup.findUnique({
      where: { profileToken },
    });

    if (!signup) {
      return NextResponse.json({ error: "Invalid or expired token." }, { status: 404 });
    }

    if (signup.profileCompletedAt) {
      return NextResponse.json({ ok: true, alreadyCompleted: true });
    }

    await prisma.waitlistSignup.update({
      where: { id: signup.id },
      data: {
        name: skipped ? signup.name : name || null,
        niche: skipped ? signup.niche : niche || null,
        earningsBand: skipped ? signup.earningsBand : earningsBand || null,
        painPoint: skipped ? signup.painPoint : painPoint || null,
        referralSource: skipped ? signup.referralSource : referralSource || null,
        upworkUrl: skipped ? signup.upworkUrl : upworkUrl || null,
        profileCompletedAt: new Date(),
      },
    });

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("[waitlist PATCH]", error);
    return NextResponse.json({ error: "Something went wrong." }, { status: 500 });
  }
}

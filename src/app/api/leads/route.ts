// src/app/api/leads/route.ts
import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    const {
      name,
      email,
      company,
      phone,
      source,
      campaign,
    } = body as {
      name?: string;
      email?: string;
      company?: string;
      phone?: string;
      source?: string;
      campaign?: string;
    };

    if (!name || !email) {
      return NextResponse.json(
        { error: "Name and email are required." },
        { status: 400 }
      );
    }

    const lead = await prisma.lead.create({
      data: {
        name,
        email,
        company,
        phone,
        source: source ?? "linkedin",
        campaign: campaign ?? null,
      },
    });

    return NextResponse.json({ lead }, { status: 201 });
  } catch (err) {
    console.error("Error creating lead:", err);
    return NextResponse.json(
      { error: "Failed to create lead." },
      { status: 500 }
    );
  }
}

// (Optional) simple GET for debugging later
export async function GET() {
  try {
    const leads = await prisma.lead.findMany({
      orderBy: { createdAt: "desc" },
      take: 50,
    });
    return NextResponse.json({ leads });
  } catch (err) {
    console.error("Error fetching leads:", err);
    return NextResponse.json(
      { error: "Failed to fetch leads." },
      { status: 500 }
    );
  }
}

import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    console.log("Membership application:", body);
    return NextResponse.json({ success: true, message: "Application received" });
  } catch {
    return NextResponse.json(
      { detail: "Failed to process application" },
      { status: 500 }
    );
  }
}

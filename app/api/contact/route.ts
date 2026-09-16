import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    console.log("Contact form submission:", body);
    return NextResponse.json({ success: true, message: "Message received" });
  } catch {
    return NextResponse.json(
      { detail: "Failed to process request" },
      { status: 500 }
    );
  }
}

import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();

    const fullName = formData.get("fullName")?.toString() ?? "";
    const phone = formData.get("phone")?.toString() ?? "";
    const destination = formData.get("destination")?.toString() ?? "";
    const category = formData.get("category")?.toString() ?? "";
    const photo = formData.get("photo") as File | null;
    const passportCopy = formData.get("passportCopy") as File | null;

    if (!fullName || !phone || !destination || !category) {
      return NextResponse.json(
        { ok: false, error: "Missing required fields." },
        { status: 400 }
      );
    }

    // TODO: Wire this up to your storage of choice, for example:
    //  - Save applicant + uploaded files to a database / S3 bucket
    //  - Send a notification email via Resend, SendGrid, etc.
    //  - Forward a message to your Telegram bot / WhatsApp Business API
    //
    // For now we just log the submission so you can confirm the form works
    // end-to-end before connecting a real backend.
    console.log("New BAHJA application:", {
      fullName,
      phone,
      destination,
      category,
      photoName: photo?.name ?? null,
      passportCopyName: passportCopy?.name ?? null,
    });

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Contact form error:", error);
    return NextResponse.json(
      { ok: false, error: "Unable to process application." },
      { status: 500 }
    );
  }
}

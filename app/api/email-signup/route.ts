export async function POST(req: Request) {
  try {
    const { email, source = "website" } = await req.json();

    if (!email || typeof email !== "string") {
      return Response.json({ error: "Valid email is required" }, { status: 400 });
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return Response.json({ error: "Invalid email format" }, { status: 400 });
    }

    // Sync to Kit (ConvertKit) if configured
    const kitApiKey = process.env.CONVERTKIT_API_KEY;
    const kitFormId = process.env.CONVERTKIT_FORM_ID;
    if (kitApiKey && kitFormId) {
      try {
        await fetch(`https://api.convertkit.com/v3/forms/${kitFormId}/subscribe`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            api_key: kitApiKey,
            email,
            first_name: "",
            fields: { source },
          }),
        });
      } catch (kitError) {
        // Log but don't fail the request if Kit is unavailable
        console.error("[Kit] Subscription error:", kitError);
      }
    }

    if (!process.env.RESEND_API_KEY) {
      // No Resend key — log to console in development
      console.log(`[Email Signup] New subscriber: ${email} (source: ${source})`);
      return Response.json({ success: true });
    }

    // Send confirmation via Resend
    const { Resend } = await import("resend");
    const resend = new Resend(process.env.RESEND_API_KEY);

    await resend.emails.send({
      from: "Lumie & Friends <hello@heylumie.org>",
      to: [email],
      subject: "Welcome to the Glowwood! ✨",
      html: `
        <div style="background-color: #0d1117; color: #f0f0f0; font-family: 'Inter', sans-serif; padding: 40px; max-width: 600px; margin: 0 auto; border-radius: 16px;">
          <div style="text-align: center; margin-bottom: 32px;">
            <div style="font-size: 48px; margin-bottom: 16px;">🌟</div>
            <h1 style="font-family: 'Nunito', sans-serif; font-size: 32px; font-weight: 800; color: #f5c842; margin: 0;">
              Welcome to the Glowwood!
            </h1>
          </div>
          <p style="font-size: 16px; line-height: 1.7; color: rgba(240,240,240,0.75);">
            You're officially part of the Glowwood family. Lumie, Nixie, and Bramble are so excited to meet you! 🐉✨
          </p>
          <p style="font-size: 16px; line-height: 1.7; color: rgba(240,240,240,0.75);">
            You'll be the first to hear about new activity bundles, free downloads, and little stories from the magical Glowwood forest.
          </p>
          <div style="text-align: center; margin-top: 32px;">
            <a href="https://heylumie.org/shop" style="background-color: #f5c842; color: #0d1117; padding: 14px 28px; border-radius: 12px; text-decoration: none; font-weight: 700; font-size: 15px;">
              Visit the Shop ✨
            </a>
          </div>
          <p style="font-size: 12px; color: rgba(240,240,240,0.3); text-align: center; margin-top: 32px;">
            © 2026 Lumie &amp; Friends. No spam — just sparkles.
          </p>
        </div>
      `,
    });

    return Response.json({ success: true });
  } catch (error) {
    console.error("Email signup error:", error);
    return Response.json({ error: "Failed to process signup" }, { status: 500 });
  }
}

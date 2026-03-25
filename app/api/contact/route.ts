export async function POST(req: Request) {
  try {
    const { name, email, message } = await req.json();

    if (!name || !email || !message) {
      return Response.json({ error: "All fields are required" }, { status: 400 });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return Response.json({ error: "Invalid email format" }, { status: 400 });
    }

    if (!process.env.RESEND_API_KEY) {
      // No Resend key — log to console
      console.log(`[Contact Form] From: ${name} <${email}>`);
      console.log(`[Contact Form] Message: ${message}`);
      return Response.json({ success: true });
    }

    const { Resend } = await import("resend");
    const resend = new Resend(process.env.RESEND_API_KEY);

    // Send to site owner
    await resend.emails.send({
      from: "Lumie & Friends Contact <hello@heylumie.org>",
      to: ["hello@heylumie.org"],
      replyTo: email,
      subject: `New message from ${name}`,
      html: `
        <div style="font-family: 'Inter', sans-serif; padding: 32px; max-width: 600px; background: #f9f9f9; border-radius: 12px;">
          <h2 style="margin-top: 0;">New Contact Form Submission</h2>
          <p><strong>Name:</strong> ${name}</p>
          <p><strong>Email:</strong> ${email}</p>
          <p><strong>Message:</strong></p>
          <div style="background: white; padding: 16px; border-radius: 8px; border: 1px solid #eee;">
            <p style="white-space: pre-wrap; margin: 0;">${message}</p>
          </div>
        </div>
      `,
    });

    // Send confirmation to user
    await resend.emails.send({
      from: "Lumie & Friends <hello@heylumie.org>",
      to: [email],
      subject: "We got your message! ✨",
      html: `
        <div style="background-color: #0d1117; color: #f0f0f0; font-family: 'Inter', sans-serif; padding: 40px; max-width: 600px; margin: 0 auto; border-radius: 16px;">
          <div style="text-align: center; margin-bottom: 32px;">
            <div style="font-size: 48px; margin-bottom: 16px;">💌</div>
            <h1 style="font-family: 'Nunito', sans-serif; font-size: 28px; font-weight: 800; color: #4ecdc4; margin: 0;">
              Message received!
            </h1>
          </div>
          <p style="font-size: 16px; line-height: 1.7; color: rgba(240,240,240,0.75);">
            Hi ${name}, thank you for reaching out! We've received your message and will get back to you as soon as possible. ✨
          </p>
          <p style="font-size: 14px; color: rgba(240,240,240,0.5);">
            In the meantime, come visit us on <a href="https://instagram.com/heylumie" style="color: #4ecdc4;">Instagram</a> or explore the <a href="https://heylumie.org/shop" style="color: #f5c842;">Glowwood Shop</a>!
          </p>
          <p style="font-size: 12px; color: rgba(240,240,240,0.3); text-align: center; margin-top: 32px;">
            © 2025 Lumie & Friends.
          </p>
        </div>
      `,
    });

    return Response.json({ success: true });
  } catch (error) {
    console.error("Contact form error:", error);
    return Response.json({ error: "Failed to send message" }, { status: 500 });
  }
}

import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";

export async function POST(req: NextRequest) {
  try {
    const { name, email, subject, message, website_url, token } = await req.json();

    // 1. Honeypot Check (Trap for dumb bots)
    if (website_url) {
      console.warn("Honeypot triggered");
      // Silently return success to trick the bot
      return NextResponse.json({ success: true });
    }

    // 2. reCAPTCHA Check (Trap for sophisticated bots)
    if (!token) {
      return NextResponse.json({ error: "Missing security token." }, { status: 400 });
    }

    const recaptchaSecret = process.env.RECAPTCHA_SECRET_KEY;
    if (!recaptchaSecret) {
      console.error("Missing RECAPTCHA_SECRET_KEY");
      return NextResponse.json({ error: "Server configuration error." }, { status: 500 });
    }

    const recaptchaRes = await fetch(`https://www.google.com/recaptcha/api/siteverify`, {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: `secret=${recaptchaSecret}&response=${token}`,
    });
    
    const recaptchaData = await recaptchaRes.json();
    
    if (!recaptchaData.success || recaptchaData.score < 0.5) {
      console.warn("reCAPTCHA validation failed", recaptchaData);
      return NextResponse.json({ 
        error: `Security validation failed. Details: ${JSON.stringify(recaptchaData)}` 
      }, { status: 403 });
    }

    // Validate fields
    if (!name || !email || !subject || !message) {
      return NextResponse.json(
        { error: "All fields are required." },
        { status: 400 }
      );
    }

    // Validate Environment Variable
    if (!process.env.SMTP_PASSWORD) {
      console.error("Missing SMTP_PASSWORD environment variable");
      return NextResponse.json(
        { error: "Server configuration error. Please try again later." },
        { status: 500 }
      );
    }

    // Create transporter (Zoho Mail)
    const transporter = nodemailer.createTransport({
      host: "smtp.zoho.in",
      port: 465,
      secure: true,
      auth: {
        user: "hello@epiqu.in",
        pass: process.env.SMTP_PASSWORD,
      },
    });

    // Branded notification email to you
    await transporter.sendMail({
      from: `"EpiqU" <hello@epiqu.in>`,
      to: "hello@epiqu.in",
      replyTo: email,
      subject: `🔔 New Inquiry: ${subject} — ${name}`,
      html: `
        <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 600px; margin: 0 auto; background: #f8fafc; border-radius: 16px; overflow: hidden;">
          <!-- Header -->
          <div style="background: linear-gradient(135deg, #0041c1 0%, #0033a0 100%); padding: 32px 40px;">
            <h1 style="color: #ffffff; font-size: 20px; margin: 0 0 4px 0; font-weight: 700;">New Contact Submission</h1>
            <p style="color: rgba(255,255,255,0.8); font-size: 13px; margin: 0;">Someone reached out via the website</p>
          </div>

          <!-- Body -->
          <div style="padding: 32px 40px;">
            <!-- Contact Card -->
            <div style="background: #ffffff; border-radius: 12px; padding: 24px; margin-bottom: 24px; border: 1px solid #e2e8f0;">
              <div style="display: flex; align-items: center; margin-bottom: 16px;">
                <div style="width: 48px; height: 48px; background: linear-gradient(135deg, #0041c1, #0033a0); border-radius: 50%; display: inline-block; text-align: center; line-height: 48px; color: white; font-weight: 700; font-size: 18px;">${name.charAt(0).toUpperCase()}</div>
                <div style="margin-left: 16px;">
                  <p style="margin: 0; font-weight: 600; font-size: 16px; color: #1e293b;">${name}</p>
                  <p style="margin: 2px 0 0 0; font-size: 13px; color: #64748b;">${email}</p>
                </div>
              </div>

              <div style="border-top: 1px solid #f1f5f9; padding-top: 16px;">
                <table style="width: 100%; border-collapse: collapse;">
                  <tr>
                    <td style="padding: 8px 0; color: #64748b; font-size: 12px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.5px; width: 80px; vertical-align: top;">Subject</td>
                    <td style="padding: 8px 0; color: #1e293b; font-size: 14px; font-weight: 500;">${subject}</td>
                  </tr>
                </table>
              </div>
            </div>

            <!-- Message -->
            <div style="background: #ffffff; border-radius: 12px; padding: 24px; border: 1px solid #e2e8f0;">
              <p style="margin: 0 0 8px 0; color: #64748b; font-size: 12px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.5px;">Message</p>
              <p style="margin: 0; color: #334155; font-size: 15px; line-height: 1.7;">${message.replace(/\n/g, "<br>")}</p>
            </div>

            <!-- Quick Reply Button -->
            <div style="text-align: center; margin-top: 24px;">
              <a href="mailto:${email}?subject=Re: ${subject}" style="display: inline-block; background: #0041c1; color: #ffffff; padding: 12px 32px; border-radius: 8px; text-decoration: none; font-weight: 600; font-size: 14px;">Reply to ${name}</a>
            </div>
          </div>

          <!-- Footer -->
          <div style="padding: 20px 40px; background: #f1f5f9; text-align: center;">
            <p style="margin: 0; color: #94a3b8; font-size: 12px;">This message was sent from the EpiqU website contact form</p>
          </div>
        </div>
      `,
    });

    // Auto-response email to the sender
    await transporter.sendMail({
      from: `"EpiqU" <hello@epiqu.in>`,
      to: email,
      subject: `Thanks for reaching out, ${name}! We've got your message 🚀`,
      html: `
        <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 600px; margin: 0 auto; background: #f8fafc; border-radius: 16px; overflow: hidden;">
          <!-- Header -->
          <div style="background: linear-gradient(135deg, #0041c1 0%, #0033a0 100%); padding: 40px; text-align: center;">
            <h1 style="color: #ffffff; font-size: 24px; margin: 0 0 8px 0; font-weight: 700;">We've Got Your Message!</h1>
            <p style="color: rgba(255,255,255,0.85); font-size: 15px; margin: 0;">Our team will get back to you within 24 hours</p>
          </div>

          <!-- Body -->
          <div style="padding: 40px;">
            <p style="color: #334155; font-size: 16px; line-height: 1.7; margin: 0 0 20px 0;">
              Hi <strong>${name}</strong>,
            </p>
            <p style="color: #475569; font-size: 15px; line-height: 1.7; margin: 0 0 20px 0;">
              Thank you for reaching out to EpiqU! We've received your inquiry about <strong>${subject}</strong> and our team is already on it.
            </p>
            <p style="color: #475569; font-size: 15px; line-height: 1.7; margin: 0 0 28px 0;">
              We typically respond within 24 hours during business days. In the meantime, here's a summary of what you sent us:
            </p>

            <!-- Message Summary -->
            <div style="background: #ffffff; border-radius: 12px; padding: 24px; border-left: 4px solid #0041c1; margin-bottom: 28px;">
              <p style="margin: 0 0 4px 0; color: #64748b; font-size: 12px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.5px;">Your Message</p>
              <p style="margin: 0; color: #334155; font-size: 14px; line-height: 1.6;">${message.replace(/\n/g, "<br>")}</p>
            </div>

            <!-- What's Next -->
            <div style="background: #f0f7ff; border-radius: 12px; padding: 24px; margin-bottom: 28px;">
              <p style="margin: 0 0 12px 0; color: #0041c1; font-size: 14px; font-weight: 700;">What happens next?</p>
              <table style="width: 100%; border-collapse: collapse;">
                <tr>
                  <td style="padding: 6px 12px 6px 0; color: #0041c1; font-weight: 700; font-size: 14px; vertical-align: top;">1.</td>
                  <td style="padding: 6px 0; color: #475569; font-size: 14px;">Our team reviews your inquiry</td>
                </tr>
                <tr>
                  <td style="padding: 6px 12px 6px 0; color: #0041c1; font-weight: 700; font-size: 14px; vertical-align: top;">2.</td>
                  <td style="padding: 6px 0; color: #475569; font-size: 14px;">We'll reach out with questions or a proposal</td>
                </tr>
                <tr>
                  <td style="padding: 6px 12px 6px 0; color: #0041c1; font-weight: 700; font-size: 14px; vertical-align: top;">3.</td>
                  <td style="padding: 6px 0; color: #475569; font-size: 14px;">We schedule a call to discuss your project</td>
                </tr>
              </table>
            </div>

            <p style="color: #475569; font-size: 15px; line-height: 1.7; margin: 0 0 8px 0;">
              Need something urgent? Reply directly to this email.
            </p>
            <p style="color: #334155; font-size: 15px; line-height: 1.7; margin: 0;">
              Cheers,<br><strong>The EpiqU Team</strong>
            </p>
          </div>

          <!-- Footer -->
          <div style="padding: 24px 40px; background: #1e293b; text-align: center;">
            <p style="margin: 0 0 8px 0; color: #ffffff; font-size: 14px; font-weight: 600;">EpiqU Digital Agency</p>
            <p style="margin: 0 0 12px 0; color: #94a3b8; font-size: 13px;">Web Development • Video Production • Paid Ads • Branding</p>
            <a href="https://epiqu.in" style="color: #60a5fa; font-size: 13px; text-decoration: none;">epiqu.in</a>
          </div>
        </div>
      `,
    });

    return NextResponse.json({ success: true });
  } catch (error: any) {
    console.error("Contact form error:", error);
    return NextResponse.json(
      { error: "Failed to send message. Please try again." },
      { status: 500 }
    );
  }
}

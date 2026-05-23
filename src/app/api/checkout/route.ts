import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";

export async function POST(req: NextRequest) {
  try {
    const { to_email, tracking_id, items, total, payment_method } = await req.json();

    if (!to_email || !tracking_id || !items || !total || !payment_method) {
      return NextResponse.json(
        { error: "All fields are required." },
        { status: 400 }
      );
    }

    if (!process.env.SMTP_PASSWORD) {
      console.error("Missing SMTP_PASSWORD environment variable");
      return NextResponse.json(
        { error: "Server configuration error." },
        { status: 500 }
      );
    }

    const transporter = nodemailer.createTransport({
      host: "smtp.zoho.in",
      port: 465,
      secure: true,
      auth: {
        user: "hello@epiqu.in",
        pass: process.env.SMTP_PASSWORD,
      },
    });

    // Notify EpiqU admin
    await transporter.sendMail({
      from: `"EpiqU" <hello@epiqu.in>`,
      to: "hello@epiqu.in",
      replyTo: to_email,
      subject: `🛍️ New Order: ${tracking_id}`,
      html: `
        <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; background: #f8fafc; padding: 20px;">
          <h2>New Order Received</h2>
          <p><strong>Customer:</strong> ${to_email}</p>
          <p><strong>Tracking ID:</strong> ${tracking_id}</p>
          <p><strong>Items:</strong> ${items}</p>
          <p><strong>Total:</strong> ${total}</p>
          <p><strong>Payment Method:</strong> ${payment_method}</p>
        </div>
      `,
    });

    // Notify Customer
    await transporter.sendMail({
      from: `"EpiqU" <hello@epiqu.in>`,
      to: to_email,
      subject: `Order Confirmation - Tracking ID: ${tracking_id}`,
      html: `
        <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; background: #f8fafc; border-radius: 16px; overflow: hidden;">
          <div style="background: linear-gradient(135deg, #0041c1 0%, #0033a0 100%); padding: 40px; text-align: center;">
            <h1 style="color: #ffffff; margin: 0;">Payment Successful! 🎉</h1>
            <p style="color: rgba(255,255,255,0.85); margin: 8px 0 0 0;">Thank you for your order.</p>
          </div>
          <div style="padding: 40px;">
            <p>Hi there,</p>
            <p>Your payment has been successfully processed via ${payment_method}.</p>
            <div style="background: #ffffff; padding: 20px; border-radius: 8px; border-left: 4px solid #0041c1; margin: 20px 0;">
              <p style="margin: 0 0 10px 0;"><strong>Tracking ID:</strong> ${tracking_id}</p>
              <p style="margin: 0 0 10px 0;"><strong>Items:</strong> ${items}</p>
              <p style="margin: 0;"><strong>Total:</strong> ${total}</p>
            </div>
            <p>Our team will deliver your product links shortly.</p>
            <p>Best,<br><strong>The EpiqU Team</strong></p>
          </div>
        </div>
      `,
    });

    return NextResponse.json({ success: true });
  } catch (error: any) {
    console.error("Checkout email error:", error);
    return NextResponse.json(
      { error: "Failed to send confirmation email." },
      { status: 500 }
    );
  }
}

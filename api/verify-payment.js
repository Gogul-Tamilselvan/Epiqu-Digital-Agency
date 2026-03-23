import crypto from 'crypto';
import nodemailer from 'nodemailer';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method Not Allowed' });
  }

  const {
    razorpay_order_id,
    razorpay_payment_id,
    razorpay_signature,
    product_details, 
    email,
  } = req.body;

  const secret = process.env.RAZORPAY_KEY_SECRET;

  if (!secret) {
    return res.status(500).json({ message: 'Razorpay secret not configured' });
  }

  // 1. Signature Verification
  const text = `${razorpay_order_id}|${razorpay_payment_id}`;
  const generated_signature = crypto
    .createHmac('sha256', secret)
    .update(text)
    .digest('hex');

  if (generated_signature !== razorpay_signature) {
    return res.status(400).json({ message: 'Invalid payment signature' });
  }

  // 2. PAYMENT IS VALID - Trigger Product Delivery
  try {
    console.log(`Payment confirmed for: ${email}, Order ID: ${razorpay_order_id}`);

    // Create a list of delivery links
    const deliveryLinks = product_details.map((item) => ({
      title: item.product.title,
      url: item.product.demoUrl || 'Link pending'
    }));

    const productsListText = deliveryLinks
      .map((item) => `- ${item.title} (Link: ${item.url})`)
      .join('\n');

    // 3. SEND EMAIL (Product Delivery)
    const transporter = nodemailer.createTransport({
      host: process.env.EMAIL_HOST,
      port: process.env.EMAIL_PORT,
      secure: true, 
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    const mailOptions = {
      from: '"EpiqU Digital Solutions" <noreply@epiqu.com>',
      to: email,
      subject: 'Your Premium Assets | EpiqU Digital Store',
      text: `Hello,\n\nThank you for your purchase!\n\nAccess your products here:\n${productsListText}\n\nBest regards,\nThe EpiqU Team`,
    };

    try {
       if (process.env.EMAIL_USER) {
          await transporter.sendMail(mailOptions);
       }
    } catch (mailError) {
       console.error("Email sending failed:", mailError);
    }

    // 4. Return Success and Delivery Links to Frontend
    return res.status(200).json({
      success: true,
      message: 'Payment verified and delivery initiated.',
      order_id: razorpay_order_id,
      deliveryLinks: deliveryLinks 
    });
  } catch (error) {
    console.error('Delivery logic error:', error);
    return res.status(500).json({ message: 'Error in product delivery', error });
  }
}

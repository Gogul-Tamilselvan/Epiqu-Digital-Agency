const express = require('express');
const Razorpay = require('razorpay');
const crypto = require('crypto');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(express.json());
app.use(cors());

// Razorpay Instance
const razorpay = new Razorpay({
  key_id: process.env.VITE_RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET,
});

/**
 * Endpoint 1: Create Order
 * Called by frontend before opening Razorpay checkout
 */
app.post('/api/create-order', async (req, res) => {
  const { amount, currency = 'INR', receipt } = req.body;

  try {
    const options = {
      amount: amount * 100, // Amount is in paise (e.g., ₹10 = 1000 paise)
      currency,
      receipt: receipt || `receipt_${Date.now()}`,
    };

    const order = await razorpay.orders.create(options);
    res.status(200).json(order);
  } catch (error) {
    console.error('Error creating order:', error);
    res.status(500).json({ message: 'Internal Server Error', error });
  }
});

/**
 * Endpoint 2: Verify Payment & Final Product Delivery
 * Called by frontend after Razorpay payment is successful
 */
app.post('/api/verify-payment', async (req, res) => {
  const { 
    razorpay_order_id, 
    razorpay_payment_id, 
    razorpay_signature,
    purchased_products // List of product IDs or objects from frontend
  } = req.body;

  const key_secret = process.env.RAZORPAY_KEY_SECRET;

  // 1. Generate local signature to compare with Razorpay's signature
  const hmac = crypto.createHmac('sha256', key_secret);
  hmac.update(razorpay_order_id + '|' + razorpay_payment_id);
  const generated_signature = hmac.digest('hex');

  if (generated_signature !== razorpay_signature) {
    return res.status(400).json({ 
       success: false, 
       message: 'Payment verification failed (Invalid Signature)' 
    });
  }

  // 2. PAYMENT IS VALID - PERFORM FINAL DELIVERY
  try {
    console.log(`Payment successful for Order ID: ${razorpay_order_id}`);

    // LOGIC: Retrieve the actual product links
    // Here we extract links from the product objects sent by frontend.
    // In a production app, you would fetch these links from your Database (Firestore/MongoDB) 
    // to ensure the user actually gets what they paid for.
    
    const deliveryLinks = purchased_products.map(product => ({
      title: product.title,
      link: product.demoUrl || 'Link will be sent shortly via email',
    }));

    // 3. OPTIONAL: Send confirmation email here using Nodemailer or EmailJS

    // 4. Return success and the final product delivery links to the frontend
    res.status(200).json({
      success: true,
      message: 'Payment Verified Successfully',
      order_id: razorpay_order_id,
      deliveryLinks: deliveryLinks // These are the assets/files the user bought
    });

  } catch (error) {
    console.error('Error during product delivery:', error);
    res.status(500).json({ success: false, message: 'Delivery process failed' });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Product Delivery Server running on port ${PORT}`);
});

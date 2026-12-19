
const express = require('express');
const cors = require('cors');

const app = express();

app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5000;

const KEY_ID = process.env.RAZORPAY_KEY_ID;
const KEY_SECRET = process.env.RAZORPAY_KEY_SECRET;

const razorpayAuth =
  'Basic ' +
  Buffer.from(`${KEY_ID}:${KEY_SECRET}`).toString('base64');

app.get('/', (req, res) => {
  res.send('AQVERA Razorpay Backend Running');
});

app.post('/create-payment-link', async (req, res) => {
  try {
    const { amount, name, phone, email } = req.body;

    if (!amount || !name || !phone) {
      return res.status(400).json({
        error: 'Missing payment details',
      });
    }

    if (!Number.isInteger(amount) || amount <= 0) {
      return res.status(400).json({
        error: 'Invalid payment amount',
      });
    }

    const response = await fetch(
      'https://api.razorpay.com/v1/payment_links',
      {
        method: 'POST',
        headers: {
          Authorization: razorpayAuth,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          amount: amount,
          currency: 'INR',
          accept_partial: false,
          description: 'AQVERA Water Purifier Order',
          reference_id: `AQVERA_${Date.now()}`,
          customer: {
            name,
            contact: phone,
            ...(email ? { email } : {}),
          },
          notify: {
            sms: false,
            email: false,
          },
          reminder_enable: false,
        }),
      }
    );

    const data = await response.json();

    if (!response.ok) {
      return res.status(response.status).json({
        error: data.error?.description || 'Payment link creation failed',
      });
    }

    res.json({
      paymentLinkId: data.id,
      paymentUrl: data.short_url,
      amount: data.amount,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      error: 'Unable to create payment link',
    });
  }
});

app.get('/verify-payment/:id', async (req, res) => {
  try {
    const response = await fetch(
      `https://api.razorpay.com/v1/payment_links/${encodeURIComponent(req.params.id)}`,
      {
        headers: {
          Authorization: razorpayAuth,
        },
      }
    );

    const data = await response.json();

    if (!response.ok) {
      return res.status(response.status).json({
        error: data.error?.description || 'Verification failed',
      });
    }

    res.json({
      status: data.status,
      amount: data.amount,
      amountPaid: data.amount_paid,
      paid: data.status === 'paid' &&
            data.amount_paid === data.amount,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      error: 'Unable to verify payment',
    });
  }
});

app.listen(PORT, () => {
  console.log(`AQVERA backend running on port ${PORT}`);
});

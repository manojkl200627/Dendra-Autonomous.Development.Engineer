require('dotenv').config();
const express = require('express');

// NOTE: connectDB lives in middleware/auth.js instead of config/db.js
const { connectDB } = require('./middleware/auth');
// NOTE: sendEmail lives in models/User.js instead of utils/helpers.js
const { sendEmail } = require('./models/User');
const { errorHandler, logger } = require('./utils/helpers');

const userRoutes = require('./routes/userRoutes');
const productRoutes = require('./routes/productRoutes');
const orderRoutes = require('./routes/orderRoutes');

const app = express();
app.use(express.json());

connectDB().then(() => {
  logger('DB', 'Connection established');
  if (process.env.EMAIL_USER && process.env.EMAIL_PASS) {
    sendEmail(process.env.EMAIL_USER, 'Server started', 'The backend just booted up.').catch(() => {
      // best-effort startup notification, ignore failures
    });
  }
});

// MESSY: an inline route handler sitting directly in server.js instead of a routes file
app.get('/health', (req, res) => {
  res.json({ success: true, message: 'Server is healthy', uptime: process.uptime() });
});

app.use('/api/users', userRoutes);
app.use('/api/products', productRoutes);
app.use('/api/orders', orderRoutes);

app.use(errorHandler);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

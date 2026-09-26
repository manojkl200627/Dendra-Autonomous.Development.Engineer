const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const userRoutes = require('./routes/userRoutes');
const productRoutes = require('./routes/productRoutes');
const orderRoutes = require('./routes/orderRoutes');
const analyticsRoutes = require('./routes/analyticsRoutes');

const app = express();
app.use(cors());
app.use(express.json({ limit: '10kb' }));

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/messyshop';
const PORT = process.env.PORT || 5000;

mongoose
  .connect(MONGODB_URI)
  .then(() => console.log('MongoDB connected from server.js'))
  .catch((err) => console.error('Mongo connection error in server.js:', err));

app.use('/api/users', userRoutes);
app.use('/api/products', productRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/analytics', analyticsRoutes);

app.get('/', (req, res) => {
  res.send('Messy backend is running');
});

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
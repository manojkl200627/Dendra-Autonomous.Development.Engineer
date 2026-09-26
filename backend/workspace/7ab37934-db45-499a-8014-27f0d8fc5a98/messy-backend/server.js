const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const userRoutes = require('./routes/userRoutes');
const productRoutes = require('./routes/productRoutes');
const orderRoutes = require('./routes/orderRoutes');
const analyticsRoutes = require('./routes/analyticsRoutes');

const app = express();
app.use(cors());
app.use(express.json());

// NOTE: mongoose connection is opened directly here.
// It is ALSO opened separately inside a couple of controller files
// (userController.js, productController.js) which will each try to
// connect again on their own. This is one of the "messy structure"
// issues in this project.
mongoose
  .connect('mongodb://localhost:27017/messyshop')
  .then(() => console.log('MongoDB connected from server.js'))
  .catch((err) => console.log('Mongo connection error in server.js:', err));

app.use('/api/users', userRoutes);
app.use('/api/products', productRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/analytics', analyticsRoutes);

app.get('/', (req, res) => {
  res.send('Messy backend is running');
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

const express = require('express');
const cors = require('cors');
require('dotenv').config();

const connectDB = require('./db'); // ✅ MongoDB connection file
// Routes
const categoryRoutes = require('./routes/categoryRoutes');
const loginRoutes =require('./routes/loginRoutes');
const subcategy =require('./routes/subcategoryRoutes');
const products =require('./routes/productRoutes');
const DisplayproductRoutes = require('./routes/displayproductRoutes');
const mediaRoutes = require('./routes/mediaRoutes');
const discountRoutes =require('./routes/discountRoutes');
const CollectionRoutes =require('./routes/collectionRoutes');





const path = require('path');
const app = express();
// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
//app.use('/uploads', express.static(path.join(__dirname, 'uploads')));
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));
app.use('/uploads', express.static('uploads')); // to serve uploaded files




const PORT = 5000;

// Middleware
app.use(cors());
app.use(express.json());

// app.use(cors({
//   origin: 'http://192.168.9.115:3000/',
// }));
connectDB();

app.use('/api/loginRoutes',loginRoutes);
app.use('/api/categories', categoryRoutes);
app.use('/api/subcategory',subcategy);
app.use('/api/product',products);
app.use('/api/displayproducts',DisplayproductRoutes);

app.use('/api/media', mediaRoutes);
app.use('/api/discount',discountRoutes);
app.use('/api/collectionRoutes',CollectionRoutes);





// Root route
app.get('/', (req, res) => {
  res.send('API is running...');
});

app.post('/', (req, res) => {
  res.send('API is running...');
});
const HOST = '192.168.9.115';  // your system IP

// Start the server
// app.listen(PORT, () => {
//   console.log(`🚀 Server running at http://localhost:${PORT}`);
// });
app.listen(PORT, HOST, () => {
  console.log(`🚀 Server running at http://${HOST}:${PORT}`);
});

//0\----------------------------------------------------




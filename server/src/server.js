import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import sequelize from './config/database.js';
import path from "path";
import authRoutes from './routes/authRoutes.js';
import adminUserRoutes from './routes/admin/userRoutes.js';
import adminCategoryRoutes from './routes/admin/categoryRoutes.js';
import adminProductRoutes from './routes/admin/productRoutes.js';
import userAddressRoutes from './routes/User/addressRoutes.js';
import publicProductsRoutes from './routes/productRoutes.js';
import articleRoutes from './routes/admin/articleRoutes.js'
import userRoutes from './routes/User/userRoutes.js'
import cartRoutes from './routes/cartRoutes.js'
import ordersRouter from "./routes/orderRoutes.js";

import checkoutRoutes from "./routes/cheackOut.js";
import { fileURLToPath } from "url";
import { UPLOAD_DIR } from './bootstrap/uploads.js'; 


dotenv.config();

const app = express();

app.use(cors({ 
  origin: ['http://localhost:3000', 'http://localhost:5173'],
  credentials: true,
  allowedHeaders: ["Content-Type","Authorization"], 
  methods: ["GET","POST","PUT","PATCH","DELETE","OPTIONS"],
}));


const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use("/uploads", express.static(UPLOAD_DIR));


app.use(cookieParser(process.env.COOKIE_SECRET));
app.use(express.json());

app.use('/api/admin/users', adminUserRoutes);
app.use('/api/admin/categories', adminCategoryRoutes);
app.use('/api/admin/products', adminProductRoutes);
app.use('/api/admin/articles', articleRoutes);

app.use('/api/cart', cartRoutes); 
app.use('/api/user/addresses', userAddressRoutes);
app.use('/api/user' , userRoutes)
app.use('/api/auth', authRoutes);
app.use("/api/orders", ordersRouter);

app.use("/api/checkout", checkoutRoutes);

//get products

app.use('/api',publicProductsRoutes)

sequelize.authenticate()
  .then(() => {
    console.log('Database connected!');
  })
  .catch(err => {
    console.error('Unable to connect to the database:', err);
  });

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

  
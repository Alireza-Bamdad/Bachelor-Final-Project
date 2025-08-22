//routes/admin/productsRoutes

import express from 'express';
import {checkRole}  from '../../middleware/checkRole.js';  
import { createProduct, updateProduct, deleteProduct, getAllProducts , getProductById } from '../../controllers/admin/productController.js';  
import  {authenticate} from '../../middleware/authenticate.js';
import { upload } from '../../middleware/upload.js';

const router = express.Router();

router.post('/create-product', authenticate ,upload.single('image'),checkRole('admin'), createProduct);  
router.put('/update-product/:id', authenticate,upload.single('image'), checkRole('admin'), updateProduct); 
router.delete('/delete-product/:id', authenticate, checkRole('admin'), deleteProduct); 
router.get('/all-products',  getAllProducts);  
router.get('/product/:id', getProductById);

export default router;


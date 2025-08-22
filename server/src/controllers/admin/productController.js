import Product from '../../models/Products.js';
import { handleServerError, handleNotFound, handleConflict } from '../../errorHandling/errorHandler.js';

const SERVER_URL = process.env.SERVER_URL || 'http://localhost:5000'; 

export const createProduct = async (req, res) => {
  const { name, description, price, stock, category_id } = req.body;
  const image_url = req.file ? `${SERVER_URL}/uploads/${req.file.filename}` : null;

  try {
    const newProduct = await Product.create({
      name,
      description,
      price,
      stock,
      category_id,
      image_url,
    });
    res.status(201).json({ message: 'محصول با موفقیت ایجاد شد', product: newProduct });
  } catch (error) {
    if (error.name === 'SequelizeUniqueConstraintError' || error.name === 'SequelizeValidationError') {
      const errorMessages = error.errors.map(err => ({
        path: err.path,
        message: `فیلد ${err.path} خطا دارد: ${err.message}`,
      }));
      return res.status(400).json({ message: 'خطای اعتبارسنجی', errors: errorMessages });
    }
    return res.status(500).json({ message: 'خطای داخلی سرور، لطفاً دوباره تلاش کنید', error: error.message });
  }
};

export const updateProduct = async (req, res) => {
  const { id } = req.params;
  const { name, description, price, stock, category_id } = req.body;

  try {
    const product = await Product.findByPk(id);
    if (!product) return handleNotFound(res, 'محصول');

    const image_url = req.file ? `${SERVER_URL}/uploads/${req.file.filename}` : product.image_url;

    product.name = name || product.name;
    product.description = description || product.description;
    product.price = price || product.price;
    product.stock = stock || product.stock;
    product.category_id = category_id || product.category_id;
    product.image_url = image_url;

    await product.save();
    res.json({ message: 'محصول با موفقیت ویرایش شد', product });
  } catch (error) {
    if (error.name === 'SequelizeUniqueConstraintError' || error.name === 'SequelizeValidationError') {
      const errorMessages = error.errors.map(err => ({
        path: err.path,
        message: `فیلد ${err.path} خطا دارد: ${err.message}`,
      }));
      return res.status(400).json({ message: 'خطای اعتبارسنجی', errors: errorMessages });
    }
    return res.status(500).json({ message: 'خطای داخلی سرور، لطفاً دوباره تلاش کنید', error: error.message });
  }
};

export const deleteProduct = async (req, res) => {
  const { id } = req.params;
  try {
    const product = await Product.findByPk(id);
    if (!product) return handleNotFound(res, 'محصول');

    await product.destroy();
    res.json({ message: 'محصول با موفقیت حذف شد' });
  } catch (e) {
    return handleServerError(res, e);
  }
};

export const getAllProducts = async (req, res) => {
  try {
    const products = await Product.findAll();
    // اطمینان از اینکه هر محصول image_url کامل دارد
    const productsWithFullUrl = products.map(p => ({
      ...p.toJSON(),
      image_url: p.image_url ? p.image_url : null,
    }));
    res.json(productsWithFullUrl);
  } catch (e) {
    return handleServerError(res, e);
  }
};


export const getProductById = async (req, res) => {
  const { id } = req.params; 

  try {
    const product = await Product.findByPk(id);  

    if (!product) {
      return res.status(404).json({ success: false, message: 'محصول یافت نشد' });
    }

    res.status(200).json({ success: true, product });
  } catch (error) {
    console.error('Error getting product:', error);
    res.status(500).json({ success: false, message: error.message });
  }
};


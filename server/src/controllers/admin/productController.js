import Product from '../../models/Products.js';
import { handleServerError, handleNotFound, handleConflict } from '../../errorHandling/errorHandler.js';

const SERVER_URL = process.env.SERVER_URL || 'http://localhost:5000';

export const createProduct = async (req, res) => {
  const {
    name, description, price, stock, category_id,
    part_number, brand, compatible_vehicles, tags
  } = req.body;

  const image_url = req.file ? `${SERVER_URL}/uploads/${req.file.filename}` : null;

  try {
    const newProduct = await Product.create({
      name,
      description,
      price: price != null ? Number(price) : null,
      stock: stock != null ? Number(stock) : null,
      category_id: category_id != null ? Number(category_id) : null,
      image_url,
      part_number: part_number?.trim() || null,
      brand: brand?.trim() || null,
      // الان فقط به صورت متن ساده ذخیره می‌شوند
      compatible_vehicles: compatible_vehicles?.trim() || null,
      tags: tags?.trim() || null
    });

    res.status(201).json({ message: 'محصول با موفقیت ایجاد شد', product: newProduct });
  } catch (error) {
    if (error.name === 'SequelizeUniqueConstraintError') {
      const conflictOn = error?.errors?.[0]?.path || 'part_number';
      return handleConflict(res, `مقدار فیلد ${conflictOn} تکراری است.`);
    }
    if (error.name === 'SequelizeValidationError') {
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

  const updatable = [
    'name', 'description', 'price', 'stock', 'category_id',
    'part_number', 'brand', 'compatible_vehicles', 'tags'
  ];

  try {
    const product = await Product.findByPk(id);
    if (!product) return handleNotFound(res, 'محصول');

    const image_url = req.file ? `${SERVER_URL}/uploads/${req.file.filename}` : product.image_url;

    for (const key of updatable) {
      if (Object.prototype.hasOwnProperty.call(req.body, key)) {
        let val = req.body[key];

        if (key === 'price' || key === 'stock' || key === 'category_id') {
          val = val != null ? Number(val) : val;
        }

        if (typeof val === 'string') {
          val = val.trim();
        }

        product[key] = val === '' ? null : val;
      }
    }

    product.image_url = image_url;

    await product.save();
    res.json({ message: 'محصول با موفقیت ویرایش شد', product });
  } catch (error) {
    if (error.name === 'SequelizeUniqueConstraintError') {
      const conflictOn = error?.errors?.[0]?.path || 'part_number';
      return handleConflict(res, `مقدار فیلد ${conflictOn} تکراری است.`);
    }
    if (error.name === 'SequelizeValidationError') {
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
    const productsWithFullUrl = products.map(p => ({
      ...p.toJSON(),
      image_url: p.image_url || null,
    }));
    res.json(productsWithFullUrl);
  } catch (e) {
    return handleServerError(res, e);
  }
};

export const getProductById = async (req, res) => {
  const { id } = req.params;
  if (!id) {
    return res.status(400).json({ success: false, message: 'Product ID is required' });
  }

  try {
    const product = await Product.findByPk(id);
    if (!product) return res.status(404).json({ success: false, message: 'محصول یافت نشد' });

    res.status(200).json({ success: true, product });
  } catch (error) {
    console.error('Error getting product:', error);
    res.status(500).json({ success: false, message: error.message });
  }
};

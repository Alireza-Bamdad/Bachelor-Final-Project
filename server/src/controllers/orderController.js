// controllers/orderController,js
import { Op } from "sequelize";
import Order from "../models/Orders.js";
import OrderItem from "../models/OrderItems.js";
import Product from "../models/Products.js";
import User from "../models/User.js";


export const getMyOrders = async (req, res) => {
  try {
    const userId = req.user?.id;
    if (!userId) return res.status(401).json({ success: false, message: "وارد نشده‌اید" });

    const page = Number(req.query.page || 1);
    const pageSize = Number(req.query.pageSize || 10);
    const offset = (page - 1) * pageSize;

    const where = { user_id: userId };

    if (req.query.status) {
      where.status = req.query.status;
    }

    if (req.query.from || req.query.to) {
      where.order_date = {};
      if (req.query.from) where.order_date[Op.gte] = new Date(req.query.from);
      if (req.query.to) where.order_date[Op.lte] = new Date(req.query.to);
    }

    const { rows, count } = await Order.findAndCountAll({
      where,
      include: [
        {
          model: OrderItem,
          attributes: ["id", "product_id", "quantity", "price_at_time"],
          include: [
            {
              model: Product,
              attributes: ["id", "name", "price", "image_url"],
            },
          ],
        },
      ],
      order: [["order_date", "DESC"]],
      limit: pageSize,
      offset,
    });

    return res.json({
      success: true,
      data: rows,
      pagination: {
        page,
        pageSize,
        total: count,
        totalPages: Math.ceil(count / pageSize),
      },
    });
  } catch (err) {
    console.error("getMyOrders error:", err);
    return res.status(500).json({ success: false, message: "خطا در دریافت سفارش‌ها" });
  }
};


export const getOrderById = async (req, res) => {
  try {
    const orderId = req.params.id;
    const isAdmin = req.user?.role === "admin";

    const order = await Order.findOne({
      where: { id: orderId },
      include: [
        { model: User, attributes: ["id", "name", "email"] },
        {
          model: OrderItem,
          attributes: ["id", "product_id", "quantity", "price_at_time"],
          include: [{ model: Product, attributes: ["id", "name", "price", "image_url"] }],
        },
      ],
    });

    if (!order) return res.status(404).json({ success: false, message: "سفارش یافت نشد" });

    if (!isAdmin && order.user_id !== req.user?.id) {
      return res.status(403).json({ success: false, message: "دسترسی غیرمجاز" });
    }

    return res.json({ success: true, data: order });
  } catch (err) {
    console.error("getOrderById error:", err);
    return res.status(500).json({ success: false, message: "خطا در دریافت سفارش" });
  }
};


export const adminListOrders = async (req, res) => {
  try {
    const page = Number(req.query.page || 1);
    const pageSize = Number(req.query.pageSize || 20);
    const offset = (page - 1) * pageSize;

    const where = {};

    if (req.query.status) where.status = req.query.status;
    if (req.query.user_id) where.user_id = Number(req.query.user_id);

    if (req.query.from || req.query.to) {
      where.order_date = {};
      if (req.query.from) where.order_date[Op.gte] = new Date(req.query.from);
      if (req.query.to) where.order_date[Op.lte] = new Date(req.query.to);
    }

    const { rows, count } = await Order.findAndCountAll({
      where,
      include: [
        { model: User, attributes: ["id", "name", "email"] },
        {
          model: OrderItem,
          attributes: ["id", "product_id", "quantity", "price_at_time"],
          include: [{ model: Product, attributes: ["id", "name", "image_url", "price"] }],
        },
      ],
      order: [["order_date", "DESC"]],
      limit: pageSize,
      offset,
    });

    return res.json({
      success: true,
      data: rows,
      pagination: {
        page,
        pageSize,
        total: count,
        totalPages: Math.ceil(count / pageSize),
      },
    });
  } catch (err) {
    console.error("adminListOrders error:", err);
    return res.status(500).json({ success: false, message: "خطا در دریافت سفارش‌ها" });
  }
};


export const adminUpdateOrderStatus = async (req, res) => {
  try {
    const orderId = req.params.id;
    const { status } = req.body;

    const ALLOWED = ["processing", "paid", "shipped", "delivered", "canceled"];
    if (!ALLOWED.includes(status)) {
      return res.status(400).json({ success: false, message: "وضعیت نامعتبر است" });
    }

    const order = await Order.findByPk(orderId);
    if (!order) return res.status(404).json({ success: false, message: "سفارش یافت نشد" });

    order.status = status;
    await order.save();

    return res.json({ success: true, message: "وضعیت سفارش به‌روزرسانی شد", data: order });
  } catch (err) {
    console.error("adminUpdateOrderStatus error:", err);
    return res.status(500).json({ success: false, message: "خطا در به‌روزرسانی سفارش" });
  }
};

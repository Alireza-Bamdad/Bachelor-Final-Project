// checkoutController.js

import Order from "../models/Orders.js";
import OrderItem from "../models/OrderItems.js";
import Cart from "../models/Cart.js";
import Product from "../models/Products.js";
import sequelize from "../config/database.js";

export const checkout = async (req, res) => {
  const { id:user_id  , shipping_address } = req.body;

  if (!user_id) {
    return res.status(400).json({ success: false, message: "لطفا وارد شوید" });
  }

  if(!shipping_address){
    return res.status(400).json({ success: false, message: "ادرسی برای ارسال وارد نکزده اید" });
    
  }

  const transaction = await sequelize.transaction();

  try {
    const cartItems = await Cart.findAll({
      where: { user_id },
      include: [Product],
      transaction
    });

    if (!cartItems.length) {
      await transaction.rollback();
      return res.status(400).json({ success: false, message: "سبد خرید خالی است" });
    }

    let totalAmount = 0;
    const orderItemsData = cartItems.map((item) => {
      const price = item.Product.price;
      totalAmount += price * item.quantity;

      return {
        product_id: item.product_id,
        quantity: item.quantity,
        price_at_time: price
      };
    });

    
    const order = await Order.create(
      {
        user_id,
        total_amount: totalAmount,
        status: "processing",
        shipping_address
      },
      { transaction }
    );

    for (const item of orderItemsData) {
      await OrderItem.create(
        {
          order_id: order.id,
          product_id: item.product_id,
          quantity: item.quantity,
          price_at_time: item.price_at_time
        },
        { transaction }
      );
    }

    await Cart.destroy({ where: { user_id }, transaction });

    await transaction.commit();

    return res.json({ success: true, message: "سفارش با موفقیت ثبت شد", order_id: order.id });

  } catch (error) {
    await transaction.rollback();
    console.error("Checkout error:", error);
    return res.status(500).json({ success: false, message: "خطا در پردازش سفارش" });
  }
};

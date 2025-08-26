// routes/orders.js
import { Router } from "express";
import {
  getMyOrders,
  getOrderById,
  adminListOrders,
  adminUpdateOrderStatus,
} from "../controllers/orderController.js";

const auth = (req, res, next) => {
  if (!req.user?.id) return res.status(401).json({ success: false, message: "وارد نشده‌اید" });
  next();
};

const isAdmin = (req, res, next) => {
  if (req.user?.role !== "admin" || req.user?.role !== "super_admin") {
    return res.status(403).json({ success: false, message: "دسترسی ادمین لازم است" });
  }
  next();
};

const router = Router();

router.get("/my", auth, getMyOrders);
router.get("/:id", auth, getOrderById);

router.get("/", auth, isAdmin, adminListOrders);
router.patch("/:id/status", auth, isAdmin, adminUpdateOrderStatus);

export default router;

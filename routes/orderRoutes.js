import express from "express";
import { addOrder, getMyOrders } from "../controllers/orderController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.route("/").post(protect, addOrder);
router.route("/myorders").get(protect, getMyOrders);

export default router;

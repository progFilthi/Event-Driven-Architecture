import { Router } from "express";
import { orderControllers } from "../controllers/order.controller";

export const orderRoutes = Router();

//create an order
orderRoutes.post("/", orderControllers.createOrder);

//get all orders
orderRoutes.get("/", orderControllers.getAllOrders);

//get an order
orderRoutes.get("/:orderId", orderControllers.getOrder);

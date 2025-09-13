import { Router } from "express";
import { productControllers } from "../controllers/product.controller";

export const productRoutes = Router();

//create an order
productRoutes.post("/", productControllers.createProduct);

//get all orders
productRoutes.get("/", productControllers.getAllproducts);

//get an order
productRoutes.get("/:orderId", productControllers.getProduct);

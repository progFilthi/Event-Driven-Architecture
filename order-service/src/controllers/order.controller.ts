import type { Request, Response } from "express";
import { prisma } from "../lib/prisma";

export const orderControllers = {
  createOrder: async (req: Request, res: Response) => {
    try {
      const { name, quantity } = req.body;
      if (!name || !quantity)
        return res
          .status(400)
          .json({ Message: "Name & quantity are required" });

      const order = await prisma.order.create({
        data: {
          name,
          quantity,
        },
      });
      res.status(201).json({
        Success: true,
        Message: "Order created successfully!",
        order: order,
      });
    } catch (error) {
      res
        .status(500)
        .json({ Message: "Internal server error while creating an order" });
      console.error("Internal server error while creating an order");
    }
  },
  getAllOrders: async (req: Request, res: Response) => {
    try {
      const orders = await prisma.order.findMany({});
      // if (orders) return res.status(404).json({ Message: "Orders not found" });
      res.status(200).json({ Success: true, orders });
    } catch (error) {
      res
        .status(500)
        .json({ Message: "Internal server error while getting orders" });
      console.error("Internal server error while getting orders");
    }
  },
  getOrder: async (req: Request, res: Response) => {
    try {
      const { orderId } = req.body;
      if (!orderId)
        return res
          .status(400)
          .json({ Message: "OrderId is required in the request body" });
      const order = await prisma.order.findUnique({ where: { id: orderId } });
      res.status(200).json({ Success: true, order: order });
    } catch (error) {
      res
        .status(500)
        .json({ Message: "Internal server error while getting an order" });
      console.error("Internal server error while getting an order");
    }
  },
};

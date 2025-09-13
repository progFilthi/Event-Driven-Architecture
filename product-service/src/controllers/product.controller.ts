import type { Request, Response } from "express";
import { prisma } from "../lib/prisma";

export const productControllers = {
  createProduct: async (req: Request, res: Response) => {
    try {
      const { name, description, price, quantity } = req.body;
      if (!name || !description || !price || !quantity)
        return res.status(400).json({
          Message: "Name, price, quantity & description are required",
        });

      const product = await prisma.product.create({
        data: {
          name,
          price,
          quantity,
          description,
        },
      });
      res.status(201).json({
        Success: true,
        Message: "Product created successfully!",
        Product: product,
      });
    } catch (error) {
      res
        .status(500)
        .json({ Message: "Internal server error while creating a product" });
      console.error("Internal server error while creating a product");
    }
  },
  getAllproducts: async (req: Request, res: Response) => {
    try {
      const products = await prisma.product.findMany({});
      // if (orders) return res.status(404).json({ Message: "Orders not found" });
      res.status(200).json({ Success: true, products });
    } catch (error) {
      res
        .status(500)
        .json({ Message: "Internal server error while getting products" });
      console.error("Internal server error while getting products");
    }
  },
  getProduct: async (req: Request, res: Response) => {
    try {
      const { productId } = req.body;
      if (!productId)
        return res
          .status(400)
          .json({ Message: "ProductId is required in the request body" });
      const product = await prisma.product.findUnique({
        where: { id: productId },
      });
      res.status(200).json({ Success: true, product: product });
    } catch (error) {
      res
        .status(500)
        .json({ Message: "Internal server error while getting a product" });
      console.error("Internal server error while getting a product");
    }
  },
};

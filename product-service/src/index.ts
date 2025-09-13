import express from "express";
import { productRoutes } from "./routes/product.route";

const app = express();

app.use(express.json());

app.get("/", (_, res) => {
  res.status(200).json({ Message: "Product service running ..." });
});

app.use("/api/products", productRoutes);

const port = process.env.PORT || 8001;
app.listen(port, () => {
  console.log(`App is listening on http://localhost:${port}`);
});

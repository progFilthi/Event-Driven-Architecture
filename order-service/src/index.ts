import express from "express";
import { orderRoutes } from "./routes/order.route";

const app = express();

app.use(express.json());

app.get("/", (_, res) => {
  res.status(200).json({ Message: "Order service running ..." });
});

app.use("/api/orders", orderRoutes);

const port = process.env.PORT || 8000;
app.listen(port, () => {
  console.log(`App is listening on http://localhost:${port}`);
});

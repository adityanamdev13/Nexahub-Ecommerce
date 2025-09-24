import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectDB from "./db/db.js";
import userRoute from "./routes/user.routes.js";
import productRoute from "./routes/product.routes.js";
import categoryRoute from "./routes/category.routes.js";
import brandRoute from "./routes/brand.routes.js";
import addressRoute from "./routes/address.routes.js";
import reviewRoute from "./routes/review.routes.js";
import orderRoute from "./routes/order.routes.js";

dotenv.config();

const app = express();
const Port = process.env.PORT || 4545;

app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));

app.use(
  cors({
    origin: process.env.CORS_ORIGIN,
    credentials: true,
  })
);

app.use(express.json());

connectDB();

//routes
app.use("/api/v1/auth", userRoute);
app.use("/api/v1/product", productRoute);
app.use("/api/v1/category", categoryRoute);
app.use("/api/v1/brand", brandRoute);
app.use("/api/v1/address", addressRoute);
app.use("/api/v1/review", reviewRoute);
app.use("/api/v1/order", orderRoute);
app.listen(Port, () => {
  console.log(`Your app is listen on port:${Port}`);
});

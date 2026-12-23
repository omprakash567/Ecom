const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const dns = require("dns");
dotenv.config();

dns.setServers(["8.8.8.8", "1.1.1.1"]);
const app = express();
app.use(cors());
app.use(express.json());
mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log("Connected to MongoDB");
    })
    .catch((err) => {
        console.log("MongoDB Error:", err);
    });
const ProductSchema = new mongoose.Schema({
    name: String,
    category: String,
    price: Number,
    discountPrice: Number,
    offerPercentage: Number,
    ratings: Number,
    ratingUser: Number,
    image: String,
    description: String,
    stock: Number
});
const Product = mongoose.model("Product", ProductSchema);
app.post("/addProducts", async (req, res) => {
    try {
        const product = await Product.create(req.body);
        console.log("Product Saved:", product);
        res.status(201).json({
            success: true,
            message: "Product Added Successfully",
            product: product
        });
    } catch (err) {
        console.log("Error:", err);
        res.status(500).json({
            success: false,
            message: err.message
        });
    }
});
app.get("/products", async (req, res) => {
    try {
        const products = await Product.find();
        res.json(products);

    } catch (err) {
        console.log(err);

        res.status(500).json({
            message: err.message
        });
    }
});
app.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});
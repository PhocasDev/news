import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import { Product } from "./models/product.model.js";

dotenv.config();

const app = express();
const port = process.env.PORT 
const db = process.env.DATABASE_URL 

app.use(express.json());

// ===== Routes =====

// Create product
app.post("/api/products", async (req, res) => {
    try { 
        const product = await Product.create(req.body);
        res.status(201).json(product); 
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Get all products
app.get("/api/products", async (req, res) => {
    try {
        const products = await Product.find({});
        res.status(200).json(products);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Get product by ID
app.get("/api/products/:id", async (req, res) => {
    try {
        const { id } = req.params;
        const product = await Product.findById(id);
        if (!product) {
            return res.status(404).json({ message: "Product not found" });
        }
        res.status(200).json(product);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Connect to database
mongoose.connect(db)
  .then(() => {
      console.log("Database connected successfully");
      app.listen(port, () => {
          console.log("Server running on port 3000");
      });
  })
  .catch((err) => {
      console.log("Database connection error: ${err}");
  });


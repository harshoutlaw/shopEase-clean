const dotenv = require("dotenv");
const connectDB = require("../config/db");
const Product = require("../models/Product");

dotenv.config();

const sampleProducts = [
  {
    name: "Wireless Headphones",
    description: "Over-ear Bluetooth headphones with noise cancellation.",
    price: 59.99,
    image: "https://picsum.photos/seed/headphones/400/400",
    category: "Electronics",
    brand: "SoundPro",
    countInStock: 25,
  },
  {
    name: "Running Shoes",
    description: "Lightweight running shoes with breathable mesh.",
    price: 45.5,
    image: "https://picsum.photos/seed/shoes/400/400",
    category: "Footwear",
    brand: "SprintX",
    countInStock: 40,
  },
  {
    name: "Coffee Maker",
    description: "12-cup programmable drip coffee maker.",
    price: 34.99,
    image: "https://picsum.photos/seed/coffee/400/400",
    category: "Home",
    brand: "BrewMate",
    countInStock: 15,
  },
  {
    name: "Smart Watch",
    description: "Fitness tracking smart watch with heart rate monitor.",
    price: 89.0,
    image: "https://picsum.photos/seed/watch/400/400",
    category: "Electronics",
    brand: "FitTrack",
    countInStock: 20,
  },
  {
    name: "Backpack",
    description: "Water-resistant laptop backpack, 25L capacity.",
    price: 27.99,
    image: "https://picsum.photos/seed/backpack/400/400",
    category: "Accessories",
    brand: "TrailGo",
    countInStock: 60,
  },
  {
    name: "Desk Lamp",
    description: "LED desk lamp with adjustable brightness.",
    price: 18.5,
    image: "https://picsum.photos/seed/lamp/400/400",
    category: "Home",
    brand: "GlowHome",
    countInStock: 30,
  },
];

const importData = async () => {
  try {
    await connectDB();
    await Product.deleteMany();
    await Product.insertMany(sampleProducts);
    console.log("Sample products imported!");
    process.exit();
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
};

importData();

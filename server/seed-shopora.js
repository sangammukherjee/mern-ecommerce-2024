require("dotenv").config();
const mongoose = require("mongoose");
const Product = require("./models/Product");

const MONGODB_URI = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/mern-ecommerce";

const shoporaProducts = [
  {
    image: "https://images.unsplash.com/photo-1600294037681-c80b4cb5b434?w=800&auto=format&fit=crop&q=80",
    title: "Apple AirPods Pro (2nd Gen)",
    description: "Wireless. Effortless. Magical. Active Noise Cancellation, Adaptive Audio, and Personalized Spatial Audio.",
    category: "accessories",
    brand: "nike",
    price: 249,
    salePrice: 199,
    totalStock: 50,
    averageReview: 4.9,
  },
  {
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&auto=format&fit=crop&q=80",
    title: "Nike Air Max 270 Ultra",
    description: "The Nike Air Max 270 delivers unmatched comfort with bold style and maximum Air cushioning.",
    category: "footwear",
    brand: "nike",
    price: 160,
    salePrice: 129,
    totalStock: 35,
    averageReview: 4.8,
  },
  {
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&auto=format&fit=crop&q=80",
    title: "Fossil Minimalist Chronograph",
    description: "Sleek black stainless steel chronograph watch with genuine leather strap and sub-second precision.",
    category: "accessories",
    brand: "adidas",
    price: 189,
    salePrice: 149,
    totalStock: 25,
    averageReview: 4.7,
  },
  {
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&auto=format&fit=crop&q=80",
    title: "Herschel Heritage Backpack",
    description: "Timeless silhouette backpack constructed from durable tech fabric with padded laptop sleeve.",
    category: "accessories",
    brand: "h&m",
    price: 110,
    salePrice: 89,
    totalStock: 40,
    averageReview: 4.6,
  },
  {
    image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=800&auto=format&fit=crop&q=80",
    title: "Ray-Ban Classic Clubmaster Sunglasses",
    description: "Iconic retro style sunglasses featuring gold metal rims and green G-15 polarized lenses.",
    category: "accessories",
    brand: "zara",
    price: 140,
    salePrice: 99,
    totalStock: 30,
    averageReview: 4.7,
  },
  {
    image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800&auto=format&fit=crop&q=80",
    title: "Floral Print Tiered Maxi Dress",
    description: "Beautiful floral printed bohemian maxi dress with a flattering tie waist. Perfect for summer outings.",
    category: "women",
    brand: "zara",
    price: 79,
    salePrice: 49.99,
    totalStock: 45,
    averageReview: 4.9,
  },
  {
    image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=800&auto=format&fit=crop&q=80",
    title: "Mint Pastel Leather Handbag",
    description: "Structured pastel leather crossbody bag featuring gold hardware and removable shoulder strap.",
    category: "accessories",
    brand: "zara",
    price: 120,
    salePrice: 84,
    totalStock: 20,
    averageReview: 4.8,
  },
  {
    image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=800&auto=format&fit=crop&q=80",
    title: "Urban Denim Trucker Jacket",
    description: "Classic vintage wash denim jacket with button closure and soft sherpa lining.",
    category: "men",
    brand: "levi",
    price: 128,
    salePrice: 89,
    totalStock: 30,
    averageReview: 4.6,
  },
  {
    image: "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=800&auto=format&fit=crop&q=80",
    title: "Peach Summer Wrap Dress",
    description: "Soft viscose wrap dress with ruffled hemline and V-neck styling.",
    category: "women",
    brand: "h&m",
    price: 59,
    salePrice: 38.99,
    totalStock: 28,
    averageReview: 4.5,
  },
  {
    image: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=800&auto=format&fit=crop&q=80",
    title: "Tailored Slim Fit Blazer",
    description: "Contemporary navy blazer tailored from lightweight wool blend fabric.",
    category: "men",
    brand: "zara",
    price: 199,
    salePrice: 149,
    totalStock: 22,
    averageReview: 4.7,
  },
  {
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&auto=format&fit=crop&q=80",
    title: "Sony WH-1000XM5 Headphones",
    description: "Industry-leading noise cancelling over-ear headphones with 30-hour battery life.",
    category: "accessories",
    brand: "puma",
    price: 399,
    salePrice: 349,
    totalStock: 18,
    averageReview: 4.9,
  },
  {
    image: "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=800&auto=format&fit=crop&q=80",
    title: "Junior Kids Puffer Jacket",
    description: "Water-resistant insulated puffer jacket for kids with high thermal protection.",
    category: "kids",
    brand: "adidas",
    price: 85,
    salePrice: 59,
    totalStock: 35,
    averageReview: 4.8,
  }
];

async function seed() {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log("Connected to MongoDB for Shopora seed...");
    
    for (const p of shoporaProducts) {
      await Product.findOneAndUpdate(
        { title: p.title },
        p,
        { upsert: true, new: true }
      );
    }
    
    console.log("Shopora seed completed successfully!");
    process.exit(0);
  } catch (err) {
    console.error("Seed error:", err);
    process.exit(1);
  }
}

seed();

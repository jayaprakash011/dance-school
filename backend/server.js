require("dotenv").config();
const dns = require("dns");

// Fix Windows DNS SRV lookup failure (querySrv ECONNREFUSED) for MongoDB Atlas
try {
  if (dns.setDefaultResultOrder) {
    dns.setDefaultResultOrder("ipv4first");
  }
  dns.setServers(["8.8.8.8", "8.8.4.4", "1.1.1.1"]);
} catch (e) {
  console.warn("DNS server override warning:", e.message);
}

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");


const authRouter = require("./routers/authRouter");
const danceClassRouter = require("./routers/danceClassRouter");
const eventRouter = require("./routers/eventRouter");
const instructorRouter = require("./routers/instructorRouter");
const galleryRouter = require("./routers/galleryRouter");
const homepageRouter = require("./routers/homepageRouter");
const aboutRouter = require("./routers/aboutRouter");
const contactRouter = require("./routers/contactRouter");
const scheduleRouter = require("./routers/scheduleRouter");

const seedDatabase = require("./seed");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Base Route
app.get("/", (req, res) => {
  res.send({
    message: "Danzi Dance Club API is running",
    database: mongoose.connection.readyState === 1 ? "Connected to MongoDB" : "Connecting...",
  });
});

// API Routes
app.use("/api/auth", authRouter);
app.use("/api/classes", danceClassRouter);
app.use("/api/events", eventRouter);
app.use("/api/instructors", instructorRouter);
app.use("/api/gallery", galleryRouter);
app.use("/api/homepage", homepageRouter);
app.use("/api/about", aboutRouter);
app.use("/api/contact", contactRouter);
app.use("/api/schedule", scheduleRouter);

const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI;
const LOCAL_MONGO_URI = process.env.LOCAL_MONGO_URI || "mongodb://127.0.0.1:27017/dance_school";

async function connectDB() {
  let isConnected = false;

  try {
    console.log("Connecting to MongoDB Atlas...");
    await mongoose.connect(MONGO_URI, { serverSelectionTimeoutMS: 4000 });
    console.log("✅ Successfully connected to MongoDB Atlas!");
    isConnected = true;
  } catch (atlasErr) {
    console.warn("⚠️ Atlas Connection Warning:", atlasErr.message);
    console.log("Attempting fallback to local MongoDB instance...");
    try {
      await mongoose.connect(LOCAL_MONGO_URI, { serverSelectionTimeoutMS: 3000 });
      console.log("✅ Successfully connected to Local MongoDB!");
      isConnected = true;
    } catch (localErr) {
      console.warn("⚠️ Local MongoDB connection unavailable. Starting embedded in-memory MongoDB server...");
      try {
        const { MongoMemoryServer } = require("mongodb-memory-server");
        const mongoServer = await MongoMemoryServer.create();
        const memoryUri = mongoServer.getUri();
        await mongoose.connect(memoryUri);
        console.log("✅ Successfully connected to Embedded In-Memory MongoDB!");
        isConnected = true;
      } catch (memErr) {
        console.error("❌ Could not connect to Atlas, Local, or In-Memory Database.");
        console.error("Memory Error:", memErr.message);
      }
    }
  }

  // Seed default data if connected
  if (mongoose.connection.readyState === 1 || isConnected) {
    await seedDatabase();
  }

  app.listen(PORT, () => {
    console.log(`🚀 Danzi Dance Club API server running on http://localhost:${PORT}`);
  });
}

connectDB();
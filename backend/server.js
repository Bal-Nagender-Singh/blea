const express = require("express");
const cors = require("cors");
require("dotenv").config();

const connectDB = require("./config/db");

// Routes
const authRoutes = require("./routes/authroutes");
const corporateRoutes = require("./routes/corporateroutes");
const influencerRoutes = require("./routes/influencerroutes");
const voteRoutes = require("./routes/voteroutes");
const adminRoutes = require("./routes/adminroutes");
const publicRoutes = require("./routes/publicroutes");
const profileRoutes = require("./routes/profileroutes");

const app = express();

// Middleware
app.use(cors());
app.use(express.json({ limit: '5mb' }));
app.use(express.urlencoded({ limit: '5mb', extended: true }));

// DB Connection
connectDB();

// API Routes
app.use("/api/auth", authRoutes);
app.use("/api/apply/corporate", corporateRoutes);
app.use("/api/apply/influencer", influencerRoutes);
app.use("/api/vote", voteRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api", publicRoutes);
app.use("/api/profile", profileRoutes); 
// → gives:
// GET /api/nominees
// GET /api/leaderboard

// Health check (important for testing)
app.get("/", (req, res) => {
  res.send("API Running 🚀");
});

// Server start
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
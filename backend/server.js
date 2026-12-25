
const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const session = require("express-session");

dotenv.config();

const connectDB = require("./config/db");
const productRoutes = require("./routes/productRoutes");
const adminAuthRoutes = require("./routes/adminAuthRoutes");
const bannerRoutes = require("./routes/bannerRoutes");
const categoryRoutes = require("./routes/categoryRoutes");
const aboutRoutes = require("./routes/aboutRoutes");
const videoRoutes = require("./routes/videoRoutes");
const spotlightRoutes = require("./routes/spotlightRoutes");
const testimonialRoutes = require("./routes/testimonialRoutes");
const instagramRoutes = require("./routes/instagramRoutes");
const footerRoutes = require("./routes/footerRoutes");
const navbarRoutes = require("./routes/navbarRoutes");
const shopRoutes = require("./routes/shopRoutes");
const aboutHeroRoutes = require("./routes/aboutHeroRoutes");
const aboutStoryRoutes = require("./routes/aboutStoryRoutes");

const app = express();

const isProduction = process.env.NODE_ENV === "production";

// Render proxy configuration
if (isProduction) {
    app.set("trust proxy", 1);
}

// Middleware
const allowedOrigins = [
    "http://localhost:5173",
    "https://style-aura-27ov35s4e-mern21.vercel.app",
    "https://style-aura-m8bhjjhpb-mern21.vercel.app"
];

app.use(cors({
    origin: function (origin, callback) {
        if (!origin || allowedOrigins.includes(origin)) {
            callback(null, true);
        } else {
            callback(new Error("Not allowed by CORS"));
        }
    },
    credentials: true
}));

app.use(express.json());

app.use(
    session({
        secret: process.env.SESSION_SECRET,
        resave: false,
        saveUninitialized: false,
        cookie: {
            httpOnly: true,
            sameSite: isProduction ? "none" : "lax",
            secure: isProduction
        }
    })
);

// Database Connection
connectDB();

// Routes
app.use("/api/products", productRoutes);
app.use("/api/admin", adminAuthRoutes);
app.use("/api/banners", bannerRoutes);
app.use("/api/categories", categoryRoutes);
app.use("/api/about", aboutRoutes);
app.use("/api/video", videoRoutes);
app.use("/api/spotlight", spotlightRoutes);
app.use("/api/testimonials", testimonialRoutes);
app.use("/api/instagram", instagramRoutes);
app.use("/api/footer", footerRoutes);
app.use("/api/navbar", navbarRoutes);
app.use("/api/shop", shopRoutes);
app.use("/api/about-hero", aboutHeroRoutes);
app.use("/api/about-story", aboutStoryRoutes);

// Home Route
app.get("/", (req, res) => {
    res.send("StyleAura's Backend is Running");
});

// Server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});

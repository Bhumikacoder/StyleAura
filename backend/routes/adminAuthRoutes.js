
const express = require("express");
const router = express.Router();

const {
    adminLogin,
    verifyAdmin,
    adminLogout
} = require("../controllers/adminAuthController");

const adminAuth = require("../middleware/adminAuth");

router.post("/login", adminLogin);
router.get("/verify", adminAuth, verifyAdmin);
router.post("/logout", adminAuth, adminLogout);

module.exports = router;

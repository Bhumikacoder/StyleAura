
const express = require("express");
const router = express.Router();

const {
    addProduct,
    getProducts,
    updateProduct,
    deleteProduct
} = require("../controllers/productController");

const adminAuth = require("../middleware/adminAuth");

// Public Route
router.get("/", getProducts);

// Protected Admin Routes
router.post("/add", adminAuth, addProduct);
router.put("/:id", adminAuth, updateProduct);
router.delete("/:id", adminAuth, deleteProduct);

module.exports = router;


const express = require("express");

const router = express.Router();

const {
    addProduct,
    getProducts,
    getProductById,
    updateProduct,
    deleteProduct,
    updateStock
} = require("../controllers/productController");

const {
    authMiddleware,
    adminMiddleware
} = require("../middleware/authMiddleware");

// Public routes
router.get("/", getProducts);
router.get("/:id", getProductById);

// Admin-only routes
router.post("/", authMiddleware, adminMiddleware, addProduct);

router.put("/:id", authMiddleware, adminMiddleware, updateProduct);

router.delete("/:id", authMiddleware, adminMiddleware, deleteProduct);

router.patch("/:id/stock", authMiddleware, adminMiddleware, updateStock);

module.exports = router;

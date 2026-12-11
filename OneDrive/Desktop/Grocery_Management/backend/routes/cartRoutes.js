
const express = require("express");
const router = express.Router();

const {
    authMiddleware
} = require("../middleware/authMiddleware");

const {
    getCart,
    addToCart,
    updateCartItem,
    removeFromCart,
    clearCart
} = require("../controllers/cartController");

// Check that the user is authenticated
router.use(authMiddleware);

// Allow customers only
router.use((req, res, next) => {
    if (req.user.role !== "customer") {
        return res.status(403).json({
            message: "Only customers can access the cart"
        });
    }

    next();
});

// Cart routes
router.get("/", getCart);
router.post("/add", addToCart);
router.put("/update/:productId", updateCartItem);
router.delete("/remove/:productId", removeFromCart);
router.delete("/clear", clearCart);

module.exports = router;

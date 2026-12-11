
const { getDB } = require("../config/db");
const { ObjectId } = require("mongodb");

// GET CUSTOMER CART
const getCart = async (req, res) => {
    try {
        const db = getDB();
        const userId = new ObjectId(req.user.userId);

        const cart = await db.collection("carts").findOne({ userId });

        if (!cart) {
            return res.status(200).json({
                items: [],
                totalItems: 0,
                totalPrice: 0
            });
        }

        const productIds = cart.items.map(
            item => item.productId
        );

        const products = await db.collection("products")
            .find({ _id: { $in: productIds } })
            .toArray();

        const items = cart.items
            .map(item => {
                const product = products.find(
                    p => p._id.equals(item.productId)
                );

                if (!product) return null;

                return {
                    productId: product._id,
                    name: product.name,
                    price: product.price,
                    image: product.image,
                    availableStock: product.quantity,
                    quantity: item.quantity,
                    subtotal: product.price * item.quantity
                };
            })
            .filter(Boolean);

        const totalItems = items.reduce(
            (sum, item) => sum + item.quantity, 0
        );

        const totalPrice = items.reduce(
            (sum, item) => sum + item.subtotal, 0
        );

        res.status(200).json({
            items,
            totalItems,
            totalPrice
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to retrieve cart",
            error: error.message
        });
    }
};


// ADD PRODUCT TO CART
const addToCart = async (req, res) => {
    try {
        const { productId, quantity = 1 } = req.body;

        if (!ObjectId.isValid(productId)) {
            return res.status(400).json({
                message: "Invalid product ID"
            });
        }

        if (!Number.isInteger(quantity) || quantity < 1) {
            return res.status(400).json({
                message: "Quantity must be a positive integer"
            });
        }

        const db = getDB();
        const userId = new ObjectId(req.user.userId);
        const productObjectId = new ObjectId(productId);

        const product = await db.collection("products").findOne({
            _id: productObjectId
        });

        if (!product) {
            return res.status(404).json({
                message: "Product not found"
            });
        }

        if (product.quantity < quantity) {
            return res.status(400).json({
                message: "Not enough stock available"
            });
        }

        const carts = db.collection("carts");

        const cart = await carts.findOne({ userId });

        const existingItem = cart?.items.find(
            item => item.productId.equals(productObjectId)
        );

        const newQuantity = existingItem
            ? existingItem.quantity + quantity
            : quantity;

        if (newQuantity > product.quantity) {
            return res.status(400).json({
                message: "Requested quantity exceeds available stock"
            });
        }

        if (existingItem) {
            await carts.updateOne(
                {
                    userId,
                    "items.productId": productObjectId
                },
                {
                    $inc: {
                        "items.$.quantity": quantity
                    },
                    $set: {
                        updatedAt: new Date()
                    }
                }
            );
        } else {
            await carts.updateOne(
                { userId },
                {
                    $push: {
                        items: {
                            productId: productObjectId,
                            quantity
                        }
                    },
                    $set: {
                        updatedAt: new Date()
                    },
                    $setOnInsert: {
                        userId
                    }
                },
                { upsert: true }
            );
        }

        res.status(200).json({
            message: "Product added to cart successfully"
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to add product to cart",
            error: error.message
        });
    }
};


// UPDATE CART ITEM QUANTITY
const updateCartItem = async (req, res) => {
    try {
        const { productId } = req.params;
        const { quantity } = req.body;

        if (!ObjectId.isValid(productId)) {
            return res.status(400).json({
                message: "Invalid product ID"
            });
        }

        if (!Number.isInteger(quantity) || quantity < 1) {
            return res.status(400).json({
                message: "Quantity must be at least 1"
            });
        }

        const db = getDB();
        const userId = new ObjectId(req.user.userId);
        const productObjectId = new ObjectId(productId);

        const product = await db.collection("products").findOne({
            _id: productObjectId
        });

        if (!product) {
            return res.status(404).json({
                message: "Product not found"
            });
        }

        if (quantity > product.quantity) {
            return res.status(400).json({
                message: "Requested quantity exceeds available stock"
            });
        }

        const result = await db.collection("carts").updateOne(
            {
                userId,
                "items.productId": productObjectId
            },
            {
                $set: {
                    "items.$.quantity": quantity,
                    updatedAt: new Date()
                }
            }
        );

        if (result.matchedCount === 0) {
            return res.status(404).json({
                message: "Cart item not found"
            });
        }

        res.status(200).json({
            message: "Cart quantity updated successfully"
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to update cart",
            error: error.message
        });
    }
};


// REMOVE PRODUCT FROM CART
const removeFromCart = async (req, res) => {
    try {
        const { productId } = req.params;

        if (!ObjectId.isValid(productId)) {
            return res.status(400).json({
                message: "Invalid product ID"
            });
        }

        const db = getDB();
        const userId = new ObjectId(req.user.userId);

        await db.collection("carts").updateOne(
            { userId },
            {
                $pull: {
                    items: {
                        productId: new ObjectId(productId)
                    }
                },
                $set: {
                    updatedAt: new Date()
                }
            }
        );

        res.status(200).json({
            message: "Product removed from cart"
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to remove product",
            error: error.message
        });
    }
};


// CLEAR CUSTOMER CART
const clearCart = async (req, res) => {
    try {
        const db = getDB();
        const userId = new ObjectId(req.user.userId);

        await db.collection("carts").deleteOne({ userId });

        res.status(200).json({
            message: "Cart cleared successfully"
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to clear cart",
            error: error.message
        });
    }
};

module.exports = {
    getCart,
    addToCart,
    updateCartItem,
    removeFromCart,
    clearCart
};

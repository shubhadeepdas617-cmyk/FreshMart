
const { getDB } = require("../config/db");
const { ObjectId } = require("mongodb");

// ADD PRODUCT (ADMIN)
const addProduct = async (req, res) => {
    try {
        const {
            name,
            category,
            price,
            quantity,
            description,
            image
        } = req.body;

        if (!name || !category || price === undefined || quantity === undefined) {
            return res.status(400).json({
                message: "Name, category, price and quantity are required"
            });
        }

        if (
            !Number.isFinite(Number(price)) ||
            Number(price) <= 0 ||
            !Number.isInteger(Number(quantity)) ||
            Number(quantity) < 0
        ) {
            return res.status(400).json({
                message: "Price must be positive and quantity must be a non-negative integer"
            });
        }

        const db = getDB();

        const product = {
            name: name.trim(),
            category: category.trim(),
            price: Number(price),
            quantity: Number(quantity),
            description: description || "",
            image: image || "",
            createdAt: new Date(),
            updatedAt: new Date()
        };

        const result = await db.collection("products").insertOne(product);

        res.status(201).json({
            message: "Product added successfully",
            product: {
                _id: result.insertedId,
                ...product
            }
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to add product",
            error: error.message
        });
    }
};


// GET ALL PRODUCTS (PUBLIC)
const getProducts = async (req, res) => {
    try {
        const db = getDB();

        const { category, search } = req.query;

        const filter = {};

        if (category) {
            filter.category = {
                $regex: category,
                $options: "i"
            };
        }

        if (search) {
            filter.name = {
                $regex: search,
                $options: "i"
            };
        }

        const products = await db.collection("products")
            .find(filter)
            .sort({ createdAt: -1 })
            .toArray();

        res.status(200).json({
            count: products.length,
            products
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to retrieve products",
            error: error.message
        });
    }
};


// GET SINGLE PRODUCT
const getProductById = async (req, res) => {
    try {
        const { id } = req.params;

        if (!ObjectId.isValid(id)) {
            return res.status(400).json({
                message: "Invalid product ID"
            });
        }

        const db = getDB();

        const product = await db.collection("products").findOne({
            _id: new ObjectId(id)
        });

        if (!product) {
            return res.status(404).json({
                message: "Product not found"
            });
        }

        res.status(200).json({
            product
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to retrieve product",
            error: error.message
        });
    }
};


// UPDATE PRODUCT DETAILS AND PRICE (ADMIN)
const updateProduct = async (req, res) => {
    try {
        const { id } = req.params;

        if (!ObjectId.isValid(id)) {
            return res.status(400).json({
                message: "Invalid product ID"
            });
        }

        const allowedFields = [
            "name",
            "category",
            "price",
            "description",
            "image"
        ];

        const updates = {};

        for (const field of allowedFields) {
            if (req.body[field] !== undefined) {
                updates[field] = req.body[field];
            }
        }

        if (Object.keys(updates).length === 0) {
            return res.status(400).json({
                message: "No valid fields provided for update"
            });
        }

        if (
            updates.name !== undefined &&
            (typeof updates.name !== "string" || !updates.name.trim())
        ) {
            return res.status(400).json({
                message: "Invalid product name"
            });
        }

        if (
            updates.category !== undefined &&
            (typeof updates.category !== "string" || !updates.category.trim())
        ) {
            return res.status(400).json({
                message: "Invalid category"
            });
        }

        if (updates.name !== undefined) {
            updates.name = updates.name.trim();
        }

        if (updates.category !== undefined) {
            updates.category = updates.category.trim();
        }

        if (updates.price !== undefined) {
            if (!Number.isFinite(Number(updates.price)) ||
                Number(updates.price) <= 0) {
                return res.status(400).json({
                    message: "Price must be greater than zero"
                });
            }

            updates.price = Number(updates.price);
        }

        if (updates.description !== undefined &&
            typeof updates.description !== "string") {
            return res.status(400).json({
                message: "Description must be a string"
            });
        }

        if (updates.image !== undefined &&
            typeof updates.image !== "string") {
            return res.status(400).json({
                message: "Image must be a string"
            });
        }

        updates.updatedAt = new Date();

        const db = getDB();

        const result = await db.collection("products").updateOne(
            { _id: new ObjectId(id) },
            { $set: updates }
        );

        if (result.matchedCount === 0) {
            return res.status(404).json({
                message: "Product not found"
            });
        }

        const updatedProduct = await db.collection("products").findOne({
            _id: new ObjectId(id)
        });

        res.status(200).json({
            message: "Product updated successfully",
            product: updatedProduct
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to update product",
            error: error.message
        });
    }
};


// DELETE PRODUCT (ADMIN)
const deleteProduct = async (req, res) => {
    try {
        const { id } = req.params;

        if (!ObjectId.isValid(id)) {
            return res.status(400).json({
                message: "Invalid product ID"
            });
        }

        const db = getDB();

        const result = await db.collection("products").deleteOne({
            _id: new ObjectId(id)
        });

        if (result.deletedCount === 0) {
            return res.status(404).json({
                message: "Product not found"
            });
        }

        res.status(200).json({
            message: "Product deleted successfully"
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to delete product",
            error: error.message
        });
    }
};


// UPDATE STOCK QUANTITY (ADMIN)
const updateStock = async (req, res) => {
    try {
        const { id } = req.params;
        const { quantity } = req.body;

        if (!ObjectId.isValid(id)) {
            return res.status(400).json({
                message: "Invalid product ID"
            });
        }

        if (!Number.isInteger(quantity) || quantity < 0) {
            return res.status(400).json({
                message: "Quantity must be a non-negative integer"
            });
        }

        const db = getDB();

        const result = await db.collection("products").updateOne(
            { _id: new ObjectId(id) },
            {
                $set: {
                    quantity,
                    updatedAt: new Date()
                }
            }
        );

        if (result.matchedCount === 0) {
            return res.status(404).json({
                message: "Product not found"
            });
        }

        const product = await db.collection("products").findOne({
            _id: new ObjectId(id)
        });

        res.status(200).json({
            message: "Stock updated successfully",
            product
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to update stock",
            error: error.message
        });
    }
};


module.exports = {
    addProduct,
    getProducts,
    getProductById,
    updateProduct,
    deleteProduct,
    updateStock
};

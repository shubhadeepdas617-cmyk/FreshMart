
require("dotenv").config();

const bcrypt = require("bcryptjs");
const { connectDB, getDB } = require("./config/db");

const createAdmin = async () => {
    try {
        await connectDB();

        const db = getDB();

        const email = process.env.ADMIN_EMAIL.toLowerCase();

        const existingAdmin = await db.collection("users").findOne({
            email
        });

        if (existingAdmin) {
            console.log("Admin account already exists.");
            return;
        }

        const hashedPassword = await bcrypt.hash(
            process.env.ADMIN_PASSWORD,
            10
        );

        await db.collection("users").insertOne({
            name: process.env.ADMIN_NAME,
            email,
            password: hashedPassword,
            role: "admin",
            createdAt: new Date()
        });

        console.log("Admin account created successfully.");

    } catch (error) {
        console.error("Admin creation failed:", error.message);
    } finally {
        process.exit();
    }
};

createAdmin();

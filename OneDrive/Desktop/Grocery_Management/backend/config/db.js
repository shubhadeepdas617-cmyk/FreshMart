
const { MongoClient } = require("mongodb");

const client = new MongoClient(process.env.MONGODB_URI);

let db;

const connectDB = async () => {
    try {
        await client.connect();

        db = client.db(process.env.DB_NAME);

        // Prevent duplicate email registrations
        await db.collection("users").createIndex(
            { email: 1 },
            { unique: true }
        );

        console.log("MongoDB Connected Successfully");
    } catch (error) {
        console.error("MongoDB Connection Failed:", error.message);
        process.exit(1);
    }
};

const getDB = () => db;

module.exports = { connectDB, getDB };

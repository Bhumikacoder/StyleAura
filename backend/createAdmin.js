require("dotenv").config();
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const readline = require("readline/promises");
const connectDB = require("./config/db");
const Admin = require("./models/Admin");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

const createAdmin = async () => {
    try {
        await connectDB();

        const name = await rl.question("Enter Admin Name: ");
        const email = await rl.question("Enter Admin Email: ");
        const password = await rl.question("Enter Admin Password: ");

        const existingAdmin = await Admin.findOne({ email });

        if (existingAdmin) {
            console.log("Admin already exists!");
            return;
        }

        const hashedPassword = await bcrypt.hash(password, 12);

        const admin = new Admin({
            name,
            email,
            password: hashedPassword
        });

        await admin.save();

        console.log("Admin Created Successfully!");

    } catch (error) {
        console.log("Error:", error.message);
    } finally {
        rl.close();
        await mongoose.connection.close();
    }
};

createAdmin();

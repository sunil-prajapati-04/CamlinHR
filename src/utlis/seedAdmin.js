import User from "../models/user.model.js";
import { config } from "dotenv";
config();
const adminPassword = process.env.ADMIN_PASSWORD;
const seedAdmin = async () => {

    try {

        // check if any admin exists
        const adminExists = await User.findOne({
            role: "admin"
        });

        if (adminExists) {
            console.log("Admin already exists");
            return;

        }

        // create admin


        const admin = await User.create({

            name: process.env.ADMIN_NAME,
            email: process.env.ADMIN_EMAIL,
            password: adminPassword,
            role: "admin",
            department: "CEO"
        });

        console.log("Admin seeded successfully:", admin.email);
    } catch (error) {
        console.log("Seed admin error:", error);
    }
};

export default seedAdmin;

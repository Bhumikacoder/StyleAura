
const Admin = require("../models/Admin");
const bcrypt = require("bcryptjs");

const adminLogin = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: "Please enter email and password"
            });
        }

        const admin = await Admin.findOne({
            email: email.toLowerCase().trim()
        });

        if (!admin) {
            return res.status(401).json({
                success: false,
                message: "Invalid email or password"
            });
        }

        const isMatch = await bcrypt.compare(password, admin.password);

        if (!isMatch) {
            return res.status(401).json({
                success: false,
                message: "Invalid email or password"
            });
        }

        req.session.admin = {
            id: admin._id,
            name: admin.name,
            email: admin.email
        };

        return res.status(200).json({
            success: true,
            message: "Admin Login Successful"
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

const verifyAdmin = (req, res) => {
    res.status(200).json({
        success: true,
        admin: req.session.admin
    });
};

const adminLogout = (req, res) => {
    req.session.destroy((error) => {
        if (error) {
            return res.status(500).json({
                success: false,
                message: "Logout Failed"
            });
        }

        res.clearCookie("connect.sid");

        return res.status(200).json({
            success: true,
            message: "Admin Logout Successful"
        });
    });
};

module.exports = {
    adminLogin,
    verifyAdmin,
    adminLogout
};

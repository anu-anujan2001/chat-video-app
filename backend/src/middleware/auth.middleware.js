const User = require("../models/User");
const jwt = require("jsonwebtoken");
const dotenv = require("dotenv");

dotenv.config();


const protectedRoute = async (req, res, next) => { 
    try {
        const token = req.cookies.token;
        if (!token) {
            res.status(401);
            throw new Error("Not authorized, no token");
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        if (!decoded) {
            res.status(401);
            throw new Error("Not authorized, invalid token");
        }

        const user = await User.findById(decoded.userId).select("-password");
        if (!user) {
            res.status(401);
            throw new Error("Not authorized, user not found");
        }

        req.user = user;
        next();

    } catch (error) {
        res.status(401);
        throw new Error("Not authorized, token failed");
    }
}

module.exports = { protectedRoute };

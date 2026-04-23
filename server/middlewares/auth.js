import jwt from "jsonwebtoken";
import User from "../models/User.js";
//checks whether the token is valid or not
export const protectRoute = async (req, res, next) => {
    try {
        const token = req.headers.token;
        const decoded = jwt.verify(token, process.env.JWT_SECRET); //decodes the token
        const user = await User.findById(decoded.id).select("-password");  //feteches user from mongodb based on decoded token.
        if (!user) res.json({ success: false, message: "User not found!!" });
        req.user = user;
        next();
    }
    catch (error) {
        console.log(error.message);
        res.json({ success: false, message: error.message });
    }
}
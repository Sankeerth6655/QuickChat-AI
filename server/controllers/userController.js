import cloudinary from "../lib/cloudinary.js";
import { generateToken } from "../lib/utils.js";
import User from "../models/User.js";
import bcrypt from 'bcryptjs';

//SignUp a new User
export const signup = async (req, res) => {
    const { fullName, email, password, bio } = req.body;

    try {

        //checking if all the details are present
        if (!fullName || !email || !password || !bio) {
            return res.json({ success: false, message: "Missing Details" });
        }

        //finding if the email is already exists in the mongodb
        const user = await User.findOne({ email });
        if (user) {
            return res.json({ success: false, message: "Account already exists!!" });
        }

        //encrypting password using bcryptjs -- salt just adds random letters/chars to the password to tighten the encryption(instead of just hashing the password).for every password, diff salts are generated.
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        //creating new user in Database
        const newUser = await User.create({
            fullName, email, password: hashedPassword, bio
        });

        //generate token and send userdetails to client
        const token = generateToken(newUser._id);
        res.json({ success: true, userData: newUser, token, message: "Account created successfully" });
    }
    catch (error) {
        console.log(error.message)
        res.json({ success: false, message: error.message });
    }
}

//controller to login the user
export const login = async (req, res) => {
    try {
        let { email, password } = req.body;
        //fetch userdata using email 
        let userData = await User.findOne({ email });

        //check if the passwrod is correct
        let isPasswordCorrect = bcrypt.compare(password,userData.password);
        if (!isPasswordCorrect) {
            return res.json({ success: false, message: "Invalid Credentials!!" });
        }

        //generate token and login
        const token = generateToken(userData._id);
        res.json({ success: true, userData, token, message: "Login Successfull" });
    }
    catch (error) {
        console.log(error.message);
        res.json({ success: false, message: error.message });
    }
}

//controller to check user is authenticated
export const checkAuth = (req, res) => {
    res.json({ success: true, user: req.user });
}

//controller to update profile details
export const updateProfile = async (req, res) => {
    try {
        const { profilePic, bio, fullName } = req.body;

        const userId = req.user._id;
        let updatedUser;

        if (!profilePic) {
            updatedUser = await User.findByIdAndUpdate(userId, { bio, fullName }, { new: true });

        }
        else {
            const upload = await cloudinary.uploader.upload(profilePic);
            updatedUser = await User.findByIdAndUpdate(userId, { profilePic: upload.secure_url, bio, fullName }, { new: true })
        }
        res.json({ success: true, user: updatedUser });
    } catch (error) {
        console.log(error.message);
        res.json({ success: false, message: error.message });
    }
}
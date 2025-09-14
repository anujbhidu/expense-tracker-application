import { User } from '../modals/user.model.js';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

export const register = async (req, res) => {
    try {
        const { fullname, email, password } = req.body;
        if (!fullname || !email || !password) {
            return res.status(400).json({ message: "All fields are required", success: false });
        }

        const user = await User.findOne({ email });
        if (user) {
            return res.status(400).json({ message: "Email already exists", success: false });
        }

        const hashedPassword = await bcrypt.hash(password, 10);
        await User.create({ fullname, email, password: hashedPassword });

        return res.status(201).json({ message: "Account created successfully", success: true });

    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Server error", success: false });
    }
};

export const login = async (req, res) => {
    try {
        const { email, password } = req.body;
        if (!email || !password) {
            return res.status(400).json({ message: "All fields are required", success: false });
        }

        const useremail = email.toLowerCase(); // normalize email
        //const user = await User.findOne({ email: useremail }); // find existing user
        const user = await User.findOne({ email: { $regex: `^${useremail}$`, $options: 'i' } });

        console.log("Login email:", useremail);
        console.log("Password from request:", password);
        console.log("Password in DB:", user ? user.password : "No user found");
        console.log("SECRET_KEY from env:", process.env.SECRET_KEY);


        if (!user) {
            return res.status(400).json({ message: "Incorrect email or password", success: false });
        }

        const isPasswordMatch = await bcrypt.compare(password, user.password);
        console.log(isPasswordMatch);
        if (!isPasswordMatch) {
            return res.status(400).json({ message: "Incorrect email or password", success: false });
        }

        const tokenData = { id: user._id, email: user.email };
        const token = jwt.sign(tokenData, process.env.SECRET_KEY, { expiresIn: '1d' });
        res.cookie("token", token, { httpOnly: true, maxAge: 24*60*60*1000 }); // cookie set


        return res.status(200).json({
            message: `Welcome back ${user.fullname}`,
            user: {
                id: user._id,
                fullname: user.fullname,
                email: user.email
            },
            token, // JWT token directly
            success: true
        },console.log("Login response sent"));

    } catch (error) {
        console.log("Login error:", error);
        res.status(500).json({ message: "Server error", success: false });
    }
};


export const logout = async (req, res) => {
    try {
        return res.status(200).cookie("token", "", { maxAge: 0 }).json({
            message: "User logged out successfully",
            success: true
        });
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Server error", success: false });
    }
};

// Get logged-in user profile
export const getMyProfile = async (req, res) => {
    try {
        const userId = req.id; // set by isAuthenticated middleware
        const user = await User.findById(userId).select("-password"); // exclude password

        if (!user) {
            return res.status(404).json({
                message: "User not found",
                success: false
            });
        }

        return res.status(200).json({
            user,
            success: true
        });
    } catch (error) {
        console.log(error);
        res.status(500).json({
            message: "Server error",
            success: false
        });
    }
};

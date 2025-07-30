
const User = require("../models/user_model")

const jwt = require("jsonwebtoken");



const registerUser = async (req, res) => {
    const { fullName, email, password } = req.body;
    if (!fullName) {
        return res.status(400).json({
            error: true, message: "Full name is required"
        });
    }
    if (!email) {
        return res.status(400).json({
            error: true, message: "Email is required"
        });
    }
    if (!password) {
        return res.status(400).json({
            error: true, message: "Password is required"
        });
    }
    const isUser = await User.findOne({
        email: email,
    });
    if (isUser) {
        return res.json({
            error: true,
            message: "User already exists",
        });
    }
    const user = new User({
        fullName,
        email,
        password,
    });

    await user.save();

    const accessToken = jwt.sign({ user }, process.env.ACCESS_TOKEN_SECRET, {
        expiresIn: "30d"
    });

    return res.json({
        error: false, email:user.email, accessToken, message: "Registration Successful",
    });
};


const loginUser = async (req, res,) => {
    const { email, password } = req.body;

    if (!email) {
        return res.status(400).json({
            error: true, message: "Email is required"
        });
    }
    if (!password) {
        return res.status(400).json({
            error: true, message: "Password is required"
        });
    }
    const userInfo = await User.findOne({ email: email });
    if (!userInfo) {
        return res.status(400).json({ error: true, message: "User not found" });
    }

    if (userInfo.email === email && userInfo.password === password) {
        const user = { user: userInfo };
        const accessToken = jwt.sign(user, process.env.ACCESS_TOKEN_SECRET, { expiresIn: "30d" });
        return res.json(
            {
                error: false,
                message: "Login Successful",
                email,
                accessToken,
            }
        );
    } else {
        return res.status(400).json({
            error: true,
            message: "Invalid Credentials"
        });
    }
};

const getUser = async (req, res) => {
    const { user } = req.user;

    const isUser = await User.findOne({ _id: user._id });

    if (!isUser) {
        return res.sendStatus(401).json({
            error:true,
            message:"Internal Server Error"
        });
    }
    return res.json({
        error:false,
        user: {
            _id: isUser._id,
            fullName: isUser.fullName,
            email: isUser.email,
            createdOn: isUser.createdOn,
        },
        message: "",
    });
}

module.exports = { registerUser, loginUser, getUser };
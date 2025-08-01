
const User = require("../models/user_model");
const { sendOtpEmail } = require("../utils/mailer");

const { generateAccessToken, verifyRefreshToken, generateRefreshToken } = require("../utils/token_utils");

const tempUsers = new Map();
const generateOtp = () => Math.floor(100000 + Math.random() * 900000).toString();


const registerUser = async (req, res) => {

    try {
        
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
        if (tempUsers.has(email) || await User.findOne({ email })) {
            return res.status(409).json({ error:true,message: "Email already in use" });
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
        // Generate OTP
        const otp = generateOtp();
        const expiresAt = Date.now() + 10 * 60 * 1000; // 10 minutes
        tempUsers.set(email, {
            fullName,
            email,
            password,
            otp, expiresAt
        })
        // Send OTP via email (using your Nodemailer setup)
        await sendOtpEmail(email, otp);

        // const user = new User({
        //     fullName,
        //     email,
        //     password,
        //     role: "user"
        // });

        // await user.save();

        // // Generate tokens
        // const accessToken = generateAccessToken(user);
        // const refreshToken = generateRefreshToken(user);

        // // Store refresh token in database
        // user.refreshTokens = [refreshToken];
        // await user.save();

        // // Set session
        // req.session.userId = user._id;
        // req.session.role = user.role;
        // await req.session.save(); // Ensure session is saved
        // Set HTTP-only cookie for refresh token
        // res.cookie('refreshToken', refreshToken, {
        //     httpOnly: true,     // Not accessible via JavaScript
        //     secure: true,       // Only sent over HTTPS
        //     sameSite: 'lax',    // CSRF protection
        //     maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
        //     path: '/api/'   // Only sent to auth endpoints
        // });

        // Set session and return access token
        return res.json({
            error: false,
            // Send access token in response body
            email,
            message: "OTP sent"
        });
        // req.session.regenerate(() => {
        //     req.session.userId = user._id;
        //     req.session.role = user.role;
        //     req.session.email = user.email;

        // });
    } catch (err) {
        // console.error("Registration error:", err);
        return res.status(500).json({
            error: true,
            message: "Internal Server Error"
        });
    }
};

const logout = async (req, res) => {
    try {
        // Get refresh token from cookie
        const refreshToken = req.cookies.refreshToken;

        if (refreshToken) {
            const decoded = verifyRefreshToken(refreshToken);
            const user = await User.findById(decoded.id);
            if (user) {
                user.refreshTokens = user.refreshTokens.filter(token => token !== refreshToken);
                await user.save();
            }
        }

        // Clear the refresh token cookie
        res.clearCookie('refreshToken', {
            path: '/api/'  // Must match cookie path
        });

        // Session logout
        req.session.destroy((err) => {
            if (err) {
                // console.error('Session destruction error:', err);
                return res.status(500).json({
                    error: true,
                    message: 'Logout failed'
                });
            }
            res.clearCookie('connect.sid');
            return res.status(204).send();
        });
    } catch (err) {
        res.sendStatus(500);
    }
}


const loginUser = async (req, res,) => {
    try {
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

        const user = await User.findOne({ email });
        if (!user) return res.status(401).json({ error: true, message: 'Invalid credentials' });


        const isMatch = await user.comparePassword(password);
        if (!isMatch) return res.status(401).json({ error: true, message: 'Invalid credentials' });

        // Generate tokens
        const accessToken = generateAccessToken(user);
        const refreshToken = generateRefreshToken(user);

        // Store refresh token in database
        user.refreshTokens = [refreshToken];
        await user.save();
        // Set session
        req.session.userId = user._id;
        req.session.role = user.role;
        await req.session.save(); // Ensure session is saved
        // Set HTTP-only cookie for refresh token
        res.cookie('refreshToken', refreshToken, {
            httpOnly: true,     // Not accessible via JavaScript
            secure: true,       // Only sent over HTTPS
            sameSite: 'lax',    // CSRF protection
            maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
            path: '/api/'   // Only sent to auth endpoints
        });

        // Set session and return access token
        req.session.regenerate(() => {
            req.session.userId = user._id;
            req.session.role = user.role;
            req.session.email = user.email;

            return res.json({
                error: false,
                accessToken,      // Send access token in response body
                email: user.email,
                message: "Login Successful"
            });
        });
    } catch (err) {
        res.status(500).json({
            error: true,
            message: err.message
        })
    }

};



const refresh = async (req, res) => {
    try {
        // Get refresh token from cookie instead of body
        const refreshToken = req.cookies.refreshToken;
        if (!refreshToken) return res.sendStatus(401);

        const decoded = verifyRefreshToken(refreshToken);
        const user = await User.findById(decoded.id);

        if (!user || !user.refreshTokens.includes(refreshToken)) {
            return res.sendStatus(403);
        }

        // Generate new tokens
        const newAccessToken = generateAccessToken(user);
        const newRefreshToken = generateRefreshToken(user);

        // Update refresh token in DB
        user.refreshTokens = user.refreshTokens.filter(token => token !== refreshToken);
        user.refreshTokens.push(newRefreshToken);
        await user.save();

        // Set new HTTP-only cookie
        res.cookie('refreshToken', newRefreshToken, {
            httpOnly: true,
            secure: true,
            sameSite: 'lax',
            maxAge: 7 * 24 * 60 * 60 * 1000,
            path: '/api/auth'
        });

        res.json({
            error:false,
            accessToken: newAccessToken  // Only return new access token
        });

    } catch (err) {
        res.sendStatus(403);
    }
}
const getUser = async (req, res) => {
    const  user  = req.user;
    

    const isUser = await User.findOne({ _id: user.id });

    if (!isUser) {
        return res.sendStatus(401).json({
            error: true,
            message: "Internal Server Error"
        });
    }
    return res.json({
        error: false,
        user: {
            _id: isUser._id,
            fullName: isUser.fullName,
            email: isUser.email,
            createdOn: isUser.createdOn,
        },
        message: "",
    });
}
const verifyOtp = async (req, res) => {
    const { email, otp } = req.body;

    // Check if temp user exists
    const tempUser = tempUsers.get(email);
    if (!tempUser) {
        return res.status(400).json({ error:true,message: "OTP expired or invalid email" });
    }

    // Check attempts
    if (tempUser.attempts >= 3) {
        tempUsers.delete(email);
        return res.status(429).json({ error:true,message: "Too many attempts" });
    }

    // Validate OTP
    if (tempUser.otp !== otp || Date.now() > tempUser.expiresAt) {
        tempUser.attempts += 1;
        return res.status(400).json({ error:true,message: "Invalid OTP" });
    }

    // Create permanent user
    const user = new User({
        fullName: tempUser.fullName,
        email: tempUser.email,
        password: tempUser.password
    });

    await user.save();

    // Cleanup
    tempUsers.delete(email);

    // Generate tokens (use your existing logic)
    const accessToken = generateAccessToken(user);

    res.json({
        error: false,
        accessToken,
        user: { email: user.email, fullName: user.fullName }
    });
};

const resendOtp = async (req, res) => {
    const { email } = req.body;

    // Check existing temp user
    const tempUser = tempUsers.get(email);
    if (!tempUser) {
        return res.status(400).json({ error:true,message: "No pending registration found" });
    }

    // Prevent abuse
    if (tempUser.resendCount >= 3) {
        tempUsers.delete(email);
        return res.status(429).json({ error:true,message: "Too many resend attempts" });
    }

    // Generate new OTP
    const newOtp = generateOtp();
    tempUser.otp = newOtp;
    tempUser.expiresAt = Date.now() + 10 * 60 * 1000;
    tempUser.resendCount = (tempUser.resendCount || 0) + 1;

    // Update storage
    tempUsers.set(email, tempUser);

    // Resend email
    await sendOtpEmail(email, newOtp);

    res.json({ error: false, message: "New OTP sent" });
};
module.exports = { registerUser, loginUser, getUser, logout, refresh, verifyOtp, resendOtp, };
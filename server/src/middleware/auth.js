const jwt = require("jsonwebtoken");

const authMiddleware = (req, res, next) => {
    // 1. Grab the "Authorization" header from the request
   const token = req.cookies.token;

if (!token) {
    return res.status(401).json({
        success: false,
        message: "No token provided"
    });
}


    try {
        // 4. Verify the token using the SAME secret we signed it with at login
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        // 5. Attach the user info (id, email) onto the request for later code to use
        req.user = decoded;

        // 6. Token is good — let the request move on to the real route
        next();
    } catch (err) {
        // 7. jwt.verify throws if the token is fake or expired
        return res.status(401).json({
            success: false,
            message: "Invalid or expired token"
        });
    }
};

module.exports = authMiddleware;

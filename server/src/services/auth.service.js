const bcrypt = require("bcryptjs");

const authRepository = require("../repositories/auth.repository");
const AppError = require("../utils/AppError");

const signup = async (userData) => {

    const existingUser =
        await authRepository.findUserByEmail(userData.email);

    if (existingUser) {
        throw new AppError("Email already exists", 409);
    }

    const hashedPassword =
        await bcrypt.hash(userData.password, 10);

    const user = {
        name: userData.name,
        email: userData.email,
        password: hashedPassword
    };

    return await authRepository.createUser(user);
};
const jwt = require("jsonwebtoken");

const login = async ({email,password})=>{

    const user =
    await authRepository.findUserByEmail(email);

    if(!user){

        throw new AppError("Invalid Credentials", 401);

    }

    const match =
    await bcrypt.compare(password,user.password);

    if(!match){

        throw new AppError("Invalid Credentials", 401);

    }
const accessToken = jwt.sign(
    { id: user.id, email: user.email },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRES }
);

const refreshToken = jwt.sign(
    { id: user.id, email: user.email },
    process.env.JWT_REFRESH_SECRET,
    { expiresIn: process.env.JWT_REFRESH_EXPIRES }
);

const { password: _password, ...safeUser } = user;

    return {
        user: safeUser,
        accessToken,
        refreshToken
    };
};

const refresh = (refreshToken) => {
    const decoded = jwt.verify(refreshToken, process.env.JWT_REFRESH_SECRET);

    const newAccessToken = jwt.sign(
        { id: decoded.id, email: decoded.email },
        process.env.JWT_SECRET,
        { expiresIn: process.env.JWT_EXPIRES }
    );

    return newAccessToken;
};



module.exports = {
    signup,
    login,
    refresh
};
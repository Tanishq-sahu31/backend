const User = require("../models/User");
const bcrypt = require("bcrypt");
const ApiError = require("../utils/ApiError");
const jwt = require("jsonwebtoken");
async function registerUser(req, res) {

    const { userName, email, password } = req.body;

    if(!userName){
        throw new ApiError(400, "please enter username");
    }
    else if(!email){
        throw new ApiError(400, "please enter email");
    }
    else if(!password){
        throw new ApiError(400, "please enter password");
    }

    const existingUser = await User.findOne({
        email: email
    });

    if(existingUser){
        throw new ApiError(409, "this email has already been registered");
    }
    else{

        const hashedPW = await bcrypt.hash(password, 10);

        const user = await User.create({
            userName,
            email,
            password: hashedPW
        });

        res.status(201).json({
            message: "User registered successfully",
            user: {
                _id: user._id,
                userName: user.userName,
                email: user.email
            }
        });
    }
}
async function loginUser(req, res) {

    const { email, password } = req.body;

    if(!email){
        throw new ApiError(400, "email is missing");
    }

    if(!password){
        throw new ApiError(400, "password is missing");
    }

    const user = await User.findOne({
        email
    });

    if(!user){
        throw new ApiError(401, "invalid email or password");
    }

    const userPassword = user.password;

    if(await bcrypt.compare(password, userPassword)){

        // valid for login

        const payload = {
            userId: user._id
        };

        const token = jwt.sign(
            payload,
            process.env.JWT_SECRET,
            { expiresIn: "1d" }
        );

        res.status(200).json({
            message: "successfully logged in",
            token: token,
            user: {
                _id: user._id,
                userName: user.userName,
                email: user.email
            }
        });
    }
    else{
        res.status(401).json({
            message: "invalid email or password"
        });
    }
}

async function getAllUser(req,res) {
   return  res.json(
    await User.find().select("-password")
   )

}
async function getProfile(req, res) {

    const user = await User.findById(req.user.userId).select("-password");

    if(!user){
        throw new ApiError(401, "user no longer exists");
    }

    res.json(user);
}
module.exports = {getProfile,registerUser,getAllUser,loginUser};
const User= require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const generateToken = (id) => {
    return jwt.sign({id}, process.env.JWT_SECRET, {expiresIn : "30d"});
}


const registerUser = async (req, res) => {
    try {
        const {name, email, phone, password } = req.body; 

        // check for null
        if(!name || !email || !phone || !password){
            return res.status(400).json({message : "Please enter all fields"});
        }

        // check if user exists
        const user = await User.findOne({$or: [{email}, {phone}]});
        if(user){
            return res.status(400).json({message : "User already exists"});
        }

        // hash password 
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        const sanitizedname = email.toLowerCase();
        const upiId = `${sanitizedname.split("@")[0]}@mobilepe`;

    // create user
    const newUser = await User.create({
        name,
        email,
        phone,
        password : hashedPassword,
        upiId
    });

     if (newUser){
        res.status(201).json({
            _id : newUser._id,
            name : newUser.name,
            email : newUser.email,
            phone : newUser.phone,
            upiId : newUser.upiId,
            balance : newUser.balance,
            hasMpinSet: false,
            token : generateToken(newUser._id)
        });
     } else {
        res.status(400).json({message : "Invalid user data"});
     }

    } catch (error) {
        res.status(500).json({message : "Server error", error : error.message});
        
    }
}


module.exports = {
    registerUser
}
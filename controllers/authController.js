const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const userModel = require("../models/userModel");

exports.register = async(req,res)=>{
    const {name,email,password,role} = req.body || {};

    if(!name || !email || !password || !role){
        return res.status(400).json({
            message:"Name, email, password, and role are required"
        });
    }

    const hashedPassword = await bcrypt.hash(password,10);

    userModel.createUser(
        name,
        email,
        hashedPassword,
        role,
        (err)=>{
            if(err){
                return res.status(500).json({
                    message: err.message
                });
            }

            res.json({
                message:"User Registered"
            });
        }
    );
};

exports.login = (req,res)=>{
    const {email,password} = req.body || {};

    if(!email || !password){
        return res.status(400).json({
            message:"Email and password are required"
        });
    }

    userModel.findUserByEmail(email,(err,user)=>{
        if(err || !user){
            return res.status(404).json({
                message:"User not found"
            });
        }

        const isMatch = bcrypt.compareSync(password,user.password);

        if(!isMatch){
            return res.status(401).json({
                message:"Invalid Password"
            });
        }

        const token = jwt.sign(
            {
                id:user.id,
                role:user.role
            },
            process.env.JWT_SECRET,
            {expiresIn:"1d"}
        );

        res.json({
            token
        });
    });
};
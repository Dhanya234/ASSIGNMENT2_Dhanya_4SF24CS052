const jwt = require("jsonwebtoken");
const userModel = require("../models/userModel");

module.exports = (req,res,next)=>{

    const authHeader = req.headers.authorization;

    if(!authHeader){
        return res.status(403).json({
            message:"Access Denied"
        });
    }

    const token = authHeader.startsWith("Bearer ") ? authHeader.slice(7) : authHeader;

    try{
        const verified = jwt.verify(
            token,
            process.env.JWT_SECRET
        );

        userModel.findUserById(verified.id, (err,user) => {
            if(err || !user){
                return res.status(403).json({
                    message:"Access Denied"
                });
            }

            req.user = verified;
            next();
        });

    }catch(err){
        res.status(403).json({
            message:"Access Denied"
        });
    }
};






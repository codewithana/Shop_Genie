import jwt from "jsonwebtoken";

const  sendToken=(user,statusCode,message,res)=>{
    const token=jwt.sign(
        {id:user.id},
        process.env.JWT_SECRET_KEY,
        {
        expiresIn: process.env.JWT_EXPIRES_IN,
        
    })

    res.status(statusCode)
    .cookie("token",token,{
        expiresIn: new Date(Date.now()+ 7*24*60*60*1000),
        httpOnly:true,
    })
    .json(
        {
            success:true,
            user,
            message,
            token
        }
    )
};

export default sendToken;
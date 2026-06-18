const User = require("../models/userModels");
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')

//register
exports.register = async(req,res)=>{

    try{

        const {name,email,password} = req.body;

        const userExists = await User.findOne({email});

        if(userExists){
            return res.json({message: "user already exists" });
        }
     
        const haspswrd = await bcrypt.hash(password,15)

        
      const user = await User.create({
        name,
        email,
        password: haspswrd
      })


       res.json({
        message:"register done",
        data:user
       })

    }catch(err){
       
    }
}


//login part

exports.login = async(req,res)=>{
    
     try{
      
        const {email,password} = req.body;

        const user = await User.findOne({email});

        if(!user){
            return res.json({message: "user not found" });
        }

        const isMatched  = await bcrypt.compare(password,user.password);

        if(!isMatched){
            return res.json({message: "invalid pswrd" });
        }

       

       const token = jwt.sign(
        {id: user._id},
        process.env.JWT_KEY,
        {expiresIn: "1h"}
       )
       
        res.json({
            message:"login done",
            data:token
        })

    }catch(err){
       
    }
}
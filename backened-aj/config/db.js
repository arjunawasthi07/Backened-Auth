const mongoose = require('mongoose');


const connectDb = async()=>{
    try{
        await mongoose.connect("mongodb+srv://arjunawasthi2473_db_user:Arjun21@cluster0.ktv8jjh.mongodb.net/?appName=Cluster0")
        console.log("Mongodb connected")
    }catch(err){
       console.log(err);
    }
}

module.exports = connectDb;
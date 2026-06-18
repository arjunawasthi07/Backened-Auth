const Student = require('../models/studentModel');


exports.createStudent = async(req,res)=>{
 try{

  const student = await Student.create(req.body)

  res.status(201).json({
   message:"Student created successfully",
   data:student
  })

 }catch(err){
  res.status(500).json({
   error:err.message
  })
 }
}



exports.ReadStudent = async(req,res)=>{
 try{

  const students = await Student.find()

  res.json({
   message:"All students fetched",
   data:students
  })

 }catch(err){
  res.status(500).json({
   error:err.message
  })
 }
}
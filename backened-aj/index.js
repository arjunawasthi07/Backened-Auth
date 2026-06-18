require('dotenv').config()

const express = require('express')
const connectdb = require('./config/db')
const StudentRoutes = require('./routes/StudentsRoutes')
const authroute = require("./routes/authRoutes")
const app = express()

app.use(express.json())

// MongoDB connection
connectdb()

// HOME
app.get("/",(req,res)=>{
 res.send("Student CRUD API running")
})


app.use("/api",StudentRoutes);
app.use(authroute);




const PORT = process.env.PORT || 4000

app.listen(PORT,()=>{
 console.log(`Server running on port ${PORT}`)
})
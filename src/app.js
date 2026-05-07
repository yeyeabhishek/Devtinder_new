const express = require("express")
const app = express()

// app.use("/",(req,res)=>{
//     res.send("Namaste Abhishek")
// })

app.use("/hello", (req,res)=>{
    res.send("Namaster frpm Hello")
})

app.use("/test", (req,res)=>{
    res.send("Namaster from test")
})

app.listen(7777, ()=>{
    console.log("Server is successfully running on port 7777.....")
})


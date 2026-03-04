const express=require("express");
const cookieParser=require("cookie-parser");
const authRouter=require("./routes/auth.routes")

const app= express();

app.use(cookieParser());
app.use(express.json());

app.use("/api/auth",authRouter)

app.get('/',(req,res)=>{
    console.log("hello");
    return res.send("Hello")
})

module.exports=app;
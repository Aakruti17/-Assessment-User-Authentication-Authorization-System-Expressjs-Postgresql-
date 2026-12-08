const express = require('express');
require("dotenv").config();

const authRoutes = require("./routes/auth.routes");
const userRoutes = require("./routes/user.routes");

const app =express();
app.use(express.json());
app.use("/api/auth",authRoutes);
app.use("/api/users",userRoutes);

app.get("/",(req,res)=>{
    res.send("welcome");
});
const port = process.env.port;
app.listen(port,()=>{
    console.log("server is running");
});

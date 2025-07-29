const express=require("express");
const cors=require("cors");
require("dotenv").config();
const app=express();

app.use(express.json());

app.use(cors({
    origin:"*",
}));


const config=require("./config/config.json");
const mongoose=require("mongoose");

mongoose.connect(config.connectionString);

const jwt=require("jsonwebtoken");
const {authenticateToken}=require("./src/utils/utilities");
const userRoutes=require("./src/user_routes")
const noteRoutes=require("./src/notes_routes")


app.get("/",(req,res)=>{
    res.json({data:"hello"});
});

app.use('/api/user',userRoutes);
app.use('/api/note',noteRoutes);
app.listen(3000);

module.exports=app;

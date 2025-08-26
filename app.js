const dotENV = require("dotenv");
dotENV.config()
const express = require("express");
const ratelimit = require("express-rate-limit");
const helmet = require("helmet");
const expressSanitize = require("express-mongo-sanitize");
const hpp = require("hpp");
const cors = require("cors");
const cookieParser = require("cookie-parser");
const mongoose = require("mongoose");
const router = require("./src/routes/api");


const app = new express();


app.use(cookieParser());
app.use(cors());
app.use(helmet());
app.use(expressSanitize());
app.use(hpp());
app.use(express.json({limit:"10mb"}));
app.use(express.urlencoded({limit:"10mb"}));


//data base connection


let url = "mongodb+srv://rakib:rakibul5@rakib.tkiuswb.mongodb.net/managementSystem"


let option = {
    user: process.env.DB_USER,
    user: process.env.DB_PASSWORD,
    autoIndex:true,
    serverSelectionTimeoutMS: 50000
};

mongoose.connect(url)
.then((res)=>{
    console.log("Database Connected")
}).catch((err)=>{
    console.log(err);
});

let limiter = ratelimit({
    windowMs: 15 * 60 * 1000,
    limit: 100,
});

app.use(limiter)

//api end point tag
app.use("/api/v1", router);
app.use(express.static('client'))
app.use("/api/v1/get-file", express.static('uploads'))
module.exports = app;

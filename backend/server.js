//const express = require ('express');
import express from "express";
import dotenv from "dotenv";
import { connectDB } from './config/db.js';
import productRoutes from "./routes/product.route.js"


dotenv.config();

const app = express();//call the function
const PORT = process.env.PORT || 5000; //functional dosent changes but istead its coming from the enviroment variable

app.use(express.json());//allows us to accept JSON data in the req.body <- MiddleWare

app.use("/api/products",productRoutes);

app.listen(PORT, () =>{
    connectDB();
    console.log ("Server started at http://localhost:" + PORT);//nodemon changes in real time & if want to visit any other page it is done by adding /users for user page

});

//
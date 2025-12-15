import express from "express"  //change that type to module
//const express = require("express") --> in package.json by default type will be  "commonjs"
import notesRoute from "./routes/notesRoute.js"
import { connectDB } from "./config/db.js";
import { rateLimiter } from "./middleware/rateLimiter.js"
import cors from "cors"
import dotenv from "dotenv";
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5001;

//middleware
//cors
app.use(cors({
    origin: "http://localhost:5173"
}))

app.use(express.json());

app.use(rateLimiter);

app.use("/api/notes", notesRoute);

connectDB().then(() => {
    app.listen(PORT, () => {
        console.log("server started in", PORT)
    })
})
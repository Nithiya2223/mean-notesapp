import express from "express"  //change that type to module
//const express = require("express") --> in package.json by default type will be  "commonjs"
import notesRoute from "./routes/notesRoute.js"
import { connectDB } from "./config/db.js";
import { rateLimiter } from "./middleware/rateLimiter.js"
import cors from "cors"
import dotenv from "dotenv";
dotenv.config();
import path from "path";



const app = express();
const PORT = process.env.PORT || 5001;
const __dirname = path.resolve(); // this will give the path where the file is present
//middleware
//cors
if (process.env.NODE_ENV !== 'producton') {
    app.use(cors({
        origin: "http://localhost:5173"
    }))
}

app.use(express.json());

app.use(rateLimiter);

app.use("/api/notes", notesRoute);

// if app is in production then the frontend will be served in same port as backend

if (process.env.NODE_ENV == "production") {
    app.use(express.static(path.join(__dirname, "../frontend/dist")));

    app.get("*", (req, res) => {
        res.sendFile(path.join(__dirname, "../frontend", "dist", "index.html"))
    })
}

connectDB().then(() => {
    app.listen(PORT, () => {
        console.log("server started in", PORT)
    })
})
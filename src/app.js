import express from "express";
import dotenv from "dotenv";
dotenv.config();

import { createServer } from "node:http";
import { connectToSocket } from "./controllers/socketManager.js"
import mongoose from "mongoose";

import cors from "cors";
import userRoutes from "./routes/users.routes.js"





const app = express();
const port = 8080;

const server = createServer(app);
const io = connectToSocket(server);

app.set("port", process.env.PORT || 8080);
app.use(cors());
app.use(express.json({limit:"40kb"}));
app.use(express.urlencoded({limit:"40kb"}));

app.use("/app/v1/users", userRoutes);


app.get("/", (req, res) => {
  return res.json({ "hi": "suru" });
});

const start = async () => {
    try {
   
        const connectionDB = await mongoose.connect(process.env.MONGO_URI);
        console.log(`MONGo connected Host: ${connectionDB.connection.host}`);

        server.listen(app.get("port"), () => {
          console.log("server is running suru on ", port);
        });
        
    } catch (error) {
        console.error("mongo err", error);
        
        
    }
  
};

start();

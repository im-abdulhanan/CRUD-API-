import { config } from "dotenv";
config();
import { conn } from "./src/DB/DBconnection.js";
import { router } from "./src/Router/studentRouter.js";
conn();
import express from "express";
const app = express();
app.use("/api", router);

const PORT = process.env.PORT ||4000
app.listen(PORT,()=>{
    console.log(`http://127.0.0.1:${PORT}`);
})

import express, { Application } from "express";
import cors from "cors";
import dotenv from "dotenv";
dotenv.config();

import bodyParser from "body-parser";
import routes from "./routes";
const helmet = require("helmet");
const cron = require("node-cron");
const app: Application = express();
 
 
app.use(express.json());
app.use(cors({
  origin: "*",  
  
}));



 
app.use(helmet());
app.use(bodyParser.json({ limit: "100mb" }));
app.use(bodyParser.urlencoded({ limit: "100mb", extended: true }));
 
app.disable("x-powered-by");
app.use("/", routes());
app.listen(process.env.PORT, () => {
  console.log(`Server is running on port ${process.env.PORT}`);
});

cron.schedule("*/3 * * * *", () => {
  console.log("Running every 3 minutes:", new Date().toLocaleTimeString());
})





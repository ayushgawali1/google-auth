import express from "express";
import 'dotenv/config';
import authRouter from "./routes/authRouter.js";
import db_connection from "./config/db_connect.js";
import cors from "cors";

const app = express();
const Port = process.env.PORT || 4001;

app.use(cors());

db_connection();

app.get('/',(req,res) => {
    res.send("<h1>Api Working</h1>");
})

app.use('/auth',authRouter);

app.listen(Port , () => {
    console.log(`Server runnung on port ${Port}`);
    console.log(`http://localhost:${Port}`);
});
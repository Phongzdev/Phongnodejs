import express from "express";
import bodyParser from "body-parser";
import viewEngine from "./config/viewEngine";
import initWebRoutes from './route/web';
import connectDB from './config/connectDB';
import cors from 'cors';
import dotenv from 'dotenv';

dotenv.config();

let app = express();

// ======================
//  CORS cấu hình chuẩn
// ======================
app.use(cors({
    origin: process.env.URL_REACT || 'http://localhost:3000', // Cho phép React truy cập
    credentials: true, // Cho phép cookie/session
    methods: ['GET', 'POST', 'OPTIONS', 'PUT', 'PATCH', 'DELETE'],
    allowedHeaders: ['X-Requested-With', 'Content-Type', 'Authorization']
}));

// Xử lý OPTIONS request thủ công (phòng trường hợp cors không bắt được)
app.options('*', cors());

// ======================
//  Body Parser
// ======================
app.use(bodyParser.json({ limit: '50mb' }));
app.use(bodyParser.urlencoded({ limit: '50mb', extended: true }));

// ======================
//  View Engine & Routes
// ======================
viewEngine(app);
initWebRoutes(app);
connectDB();

// ======================
//  Start Server
// ======================
let port = process.env.PORT || 8081;
app.listen(port, () => {
    console.log("Backend Node.js is running on port " + port);
});

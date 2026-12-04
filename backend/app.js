import express from "express";
import {config} from "dotenv";
import cors from "cors";
import cookieParser from "cookie-parser";
import fileUpload from "express-fileupload";
import {createTables} from "./utils/createTable.js";
import errorMiddleware from "./middlewares/errorMiddleware.js";
import authRoutes from "./routes/authRoutes.js";
import productRoutes from "./routes/productRoutes.js";
const app=express();
config({
    path: "./config/config.js"
});

app.use(
    cors({
        origin:[process.env.FRONTEND_URL,process.env.DASHBOARD_URL],
        methods:["GET","POST","PUT","DELETE"],
        credentials:"true",
    })
);

app.use(cookieParser());
app.use(express.json());
app.use(express.urlencoded({extended:true}));

app.use(fileUpload({
    tempFileDir: "./uploads",
    useTempFiles: true,
}));


app.use("/api/v1/auth", authRoutes);
app.use("/api/v1/product", productRoutes);

await createTables();
app.use(errorMiddleware);
export default app;

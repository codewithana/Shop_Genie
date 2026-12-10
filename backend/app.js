import express from "express";
import {config} from "dotenv";
import cors from "cors";
import cookieParser from "cookie-parser";
import fileUpload from "express-fileupload";
import {createTables} from "./utils/createTable.js";
import errorMiddleware from "./middlewares/errorMiddleware.js";
import authRoutes from "./routes/authRoutes.js";
import productRoutes from "./routes/productRoutes.js";
import adminRoutes from "./routes/adminRoutes.js";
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

app.post("/api/v1/payment/webhook",express.raw({type:"application/json"}),
    async(req , res )=>{
        const sig=req.headers["stripe-signature"];
        let event;
        try{
            event=Stripe.webhooks.constructEvent(req.body,sig,process.env.STRIPE_WEBHOOK_SECRET);
        }catch(error){
            return res.status(400).send(`Webhook Error: ${error.message || error}`);
        }

        if(event.type==="payment_intent_succeeded"){
            const paymentIntent_client_secret=event.data.object.client_secret;
            try {
                const updatedPaymentStatus="Paid";
                const paymentTableUpdateResult=await database.query(`UPDATE payments SET payment_status=$1
                    WHERE payment_intent_id =$2 RETURNING *`,[updatedPaymentStatus,paymentIntent_client_secret]);

                    
            } catch (error) {
                
            }
        }
    });
app.use(cookieParser());
app.use(express.json());
app.use(express.urlencoded({extended:true}));

app.use(fileUpload({
    tempFileDir: "./uploads",
    useTempFiles: true,
}));


app.use("/api/v1/auth", authRoutes);
app.use("/api/v1/product", productRoutes);
app.use("/api/v1/admin", adminRoutes);

await createTables();
app.use(errorMiddleware);
export default app;

import express, { urlencoded } from "express"
import dotenv from "dotenv"
import connectDB from "./db.js"
import AuthRoutes from "./routes/Auth.js";
import cookieParser from "cookie-parser";
import BlogRoutes from "./routes/Blog.js";
import dashboardRoutes from "./routes/Dashboard.js";
import commentRouter from "./routes/Comment.js";
 import cors from "cors";
import PublicRoutes from "./routes/Public.js";


dotenv.config()

const corsOption={
  origin:true,
  credentials:true,
}
 

const app = express()
app.use(express.static('public'))
app.use(express.json());
app.use(cors(corsOption));
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser())

app.use("/auth", AuthRoutes); 
app.use("/blog",BlogRoutes);
app.use("/dashboard",dashboardRoutes)
app.use('/comments',commentRouter)
app.use('/public',PublicRoutes )
 const PORT=   process.env.PORT||3000

 app.listen(PORT,()=>{
   connectDB()
    console.log(`server listen at port:${PORT}`)
 })

 
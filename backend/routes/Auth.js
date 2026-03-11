import express from "express"
import { Register,login ,logout} from "../controllers/user.controller.js"
import upload from "../middleware/multer.js"
 

const AuthRoutes=express.Router()

AuthRoutes.post('/register',upload.single('profile') ,Register)
AuthRoutes.post('/login',login)
AuthRoutes.post('/logout',logout)
export default AuthRoutes;

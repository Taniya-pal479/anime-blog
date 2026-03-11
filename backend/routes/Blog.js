import express from 'express'
import {Create,deletePost,Findposts, updatePost} from "../controllers/blog.controller.js"
import {isAdmin} from '../middleware/isAdmin.js';
import upload from "../middleware/multer.js"


const BlogRoutes= express.Router();

BlogRoutes.post("/create",isAdmin,upload.single('image'),Create);
BlogRoutes.delete("/delete/:id",deletePost)
BlogRoutes.get("/getposts",Findposts)
BlogRoutes.patch("/update/:id",isAdmin,upload.single("image"),updatePost)

export default BlogRoutes
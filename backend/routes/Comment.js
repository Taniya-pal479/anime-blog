import express from 'express'
import {comment} from '../controllers/comment.controller.js'
import { isLogin } from '../middleware/isAdmin.js'


const commentRouter=express.Router()



commentRouter.post('/addcomment',isLogin,comment)

export default commentRouter;
import express from 'express'
import { getAllData,deleteUser } from '../controllers/dashboard.controller.js';
import {isAdmin} from '../middleware/isAdmin.js';

const dashboardRoutes=express.Router();

dashboardRoutes.get("/",isAdmin,getAllData)
 
dashboardRoutes.delete("/deleteUser/:id",isAdmin,deleteUser)

 export default dashboardRoutes;
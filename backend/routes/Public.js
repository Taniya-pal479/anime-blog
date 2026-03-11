import express from 'express'
import { publicSinel } from '../controllers/public.controller.js'

const PublicRoutes=express.Router()

PublicRoutes.get('/single/:id',publicSinel)

export default PublicRoutes
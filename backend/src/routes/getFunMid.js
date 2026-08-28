import express from 'express'
import { getAnalysis } from '../controllers/getterFunctions.js'

const router4 = express.Router()

router4.post("/getSuccess",getAnalysis)

export default router4
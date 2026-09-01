import express from 'express'
import { getAnalysis } from '../controllers/getterFunctions.js'
import { GetFileinfos } from '../controllers/GetStuffsReady.js'

const router4 = express.Router()

router4.post("/getSuccess",getAnalysis)
router4.post("/GetInfoAll",GetFileinfos)

export default router4
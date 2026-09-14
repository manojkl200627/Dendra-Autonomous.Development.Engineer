import express from 'express'
import { getAnalysis } from '../controllers/getterFunctions.js'
import { GetFileinfos, GetInfoOfOrganizingChat, GetTreeDatasTack } from '../controllers/GetStuffsReady.js'

const router4 = express.Router()

router4.post("/getSuccess",getAnalysis)
router4.post("/GetInfoAll",GetFileinfos)
router4.post("/getorgINFO",GetInfoOfOrganizingChat)
router4.post("/getTreeExt",GetTreeDatasTack)
export default router4
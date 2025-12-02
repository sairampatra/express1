import express from "express"
import noteRouter from"./noteRouter"
const router  = express.Router()
router.use("/note",noteRouter)
export default router
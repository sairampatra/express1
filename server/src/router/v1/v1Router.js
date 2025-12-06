import express from "express"
import noteRouter from"./noteRouter.js"
const router  = express.Router()
router.use("/note",noteRouter)
export default router
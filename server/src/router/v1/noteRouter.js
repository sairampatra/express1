import express from "express"
import { create , read, update , dlt} from "../../controllers/CURDcontroller.js"
const router  = express.Router()
router.post("/create",create)
router.post("/update/:id",update)
router.get("/read/:id",read)
router.delete("/delete/:id",dlt)
export default router
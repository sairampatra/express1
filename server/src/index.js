import express from "express" ;
import cors from "cors"
import apiRouter from "./router/v1/apiRouter.js"
const app = express()

app.use(express.json())
app.use(express.urlencoded({extended:true}))
const corsOptions ={
    // origin:"http://localhost:5173",
    credentials:true
}
app.use(cors(corsOptions))
const PORT = 8000
app.get("/",(req,res)=>{
    return res.status(200).json({
        message:"mui backend",
        success:true
    })
})
app.use("/api",apiRouter)
app.listen(PORT,()=>{
    console.log(`server start heigola ethi ${PORT}`)
})

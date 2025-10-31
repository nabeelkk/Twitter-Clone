import express from 'express'
import authRoute from './routes/authRoute.js'
import userRoute from './routes/userRoute.js'
import dotenv from 'dotenv'
import { connectDB } from './db/connectDb.js'
import cookieParser from 'cookie-parser'



dotenv.config()

const app = express()
const port = process.env.PORT || 5005;

app.use(express.urlencoded({extended:true}))
app.use(express.json())
app.use(cookieParser())


app.use('/api/auth',authRoute)
app.use('/users',userRoute)


app.listen(port,()=>{
    console.log(`Server running on http://localhost:${port}`)
    connectDB()
})
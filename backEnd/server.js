import express from 'express'
import authRoute from './routes/authRoute.js'
import userRoute from './routes/userRoute.js'
import postRoute from './routes/postRoute.js'
import notificationRoute from './routes/notificationRoute.js'
import dotenv from 'dotenv'
import { connectDB } from './db/connectDb.js'
import cookieParser from 'cookie-parser'


//dot env config
dotenv.config()

const app = express()
const port = process.env.PORT || 5005;

app.use(express.urlencoded({extended:true}))
app.use(express.json())
app.use(cookieParser())


app.use('/api/auth',authRoute)
app.use('/api/users',userRoute)
app.use('/api/posts',postRoute)
app.use('/api/notification',notificationRoute)

app.listen(port,()=>{
    console.log(`Server running on http://localhost:${port}`)
    connectDB()
})
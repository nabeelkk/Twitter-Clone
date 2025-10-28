import express from 'express'
import authRoute from './routes/authRoute.js'
import dotenv from 'dotenv'
import { connectDB } from './db/connectDb.js'

dotenv.config()

const app = express()
const port = process.env.PORT || 5005;

app.use('/api/auth',authRoute)


app.listen(port,()=>{
    console.log(`Server running on http://localhost:${port}`)
    connectDB()
})
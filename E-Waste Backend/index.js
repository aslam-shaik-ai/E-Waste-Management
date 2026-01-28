const PORT=process.env.PORT || 5000
const dotenv=require('dotenv')
dotenv.config()
const express=require('express')
const cors=require('cors')
const app=express()
const connectDB=require('./config/db')
const itemRouter=require('./routes/itemRoute')
const userRouter=require('./routes/userRoute')
const router = require('./routes/collectionRoute')
const authRouter = require('./routes/authRoute')
const dashboardRoute=require('./routes/dashboardRoute')
const activityRouter = require('./routes/activityRoute')
const serverRouter=require('./routes/serverRoute')

connectDB()
app.use(cors({
    origin: process.env.FRONTEND_URL || 'http://localhost:5173',
    credentials: true,
  })
)
app.use(express.json())
app.use('/api', itemRouter )
app.use('/api', userRouter)
app.use('/api', router )
app.use('/api', authRouter)
app.use('/api', dashboardRoute)
app.use('/api', activityRouter)
app.use('/api', serverRouter)

app.listen(PORT, ()=>
{
    console.log('Server Started Successfully!')
})
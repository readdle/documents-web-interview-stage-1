import express from 'express'
import cors from 'cors'
import peopleRoutes from './routes/peopleRoutes'

const app = express()
app.use(cors())
app.use(express.json())

app.use('/api/people', peopleRoutes)

export default app

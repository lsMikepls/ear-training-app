import 'dotenv/config'
import express from 'express'
import progressionsRouter from './routes/progressions'
import authRouter from './routes/auth'

const PORT = process.env.PORT || 3000
const app = express()

app.use(express.json())
app.use('/api/progressions', progressionsRouter)
app.use('/api/auth', authRouter)

app.get("/health", (req, res) => {
    res.json({status: 'ok'})
})

app.listen(PORT, () => {
    console.log(`Listing on port ${PORT}`)
})

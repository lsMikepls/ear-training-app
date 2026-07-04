import 'dotenv/config'
import express from 'express'

const PORT = process.env.PORT || 3000
const app = express()

app.use(express.json())

app.get("/health", (req, res) => {
    res.json({status: 'ok'})
})

app.listen(PORT, () => {
    console.log(`Listing on port ${PORT}`)
})

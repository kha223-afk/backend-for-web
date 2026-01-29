import express from 'express'
import dotenv from 'dotenv'

dotenv.config()

const app = express()
const PORT = process.env.PORT || 4000

app.get('/', (req, res) => {
  res.send('Hello World')
})

app.get('/linkedin', (req, res) => {
  res.send('Khalikul Islam LinkedIn')
})

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`)
})

require('dotenv').config()


const express = require('express')
const app = express()
const port = process.env.PORT || 3000


app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.get('/route', (req, res) => {
  res.send('<h1>hi Asif. this is the route</h1>')
})

app.listen(process.env.PORT, () => {
  console.log(`Example app listening on port ${process.env.PORT}`)
})

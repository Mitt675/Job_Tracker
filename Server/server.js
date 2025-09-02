const express = require('express')
const mongoose = require('mongoose')
const dotenv = require('dotenv')
const jobRoutes = require('./routes/jobroutes')
const authRoutes = require('./routes/authroutes')
const path = require('path')

const app = express()
dotenv.config({ path: path.join(__dirname, '../.env') })

app.use(express.json())
app.use(express.urlencoded({extended : true}))

// Add request logging middleware
app.use((req, res, next) => {
  console.log(`${req.method} ${req.path}`, req.body)
  next()
})

app.use(express.static(path.join(__dirname,'../Client/public')))
app.use(express.static(path.join(__dirname, '../Client/javascript')))
app.use('/api/jobs', jobRoutes)
app.use('/api/auth', authRoutes)

const PORT = process.env.PORT

app.get('/', (req,res)=>{
  res.sendFile(path.join(__dirname,'../Client/public/index.html'))
})
mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log('database is connected')
    app.listen(PORT, () => {
      console.log(`server is runinng at http://localhost:${PORT}`)
    })

  })
  .catch(err => {
    console.error('mongoose error :', err)
  })

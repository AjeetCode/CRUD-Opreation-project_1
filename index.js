require('dotenv').config();
const express = require("express");
const mongoose = require('mongoose');
// const Product=require('./models/product.model.js')
const dbUrl = process.env.MONGO_URI;
const app = express()
const routes=require('./routes/product.routes.js')

//to uderstand the json data. middleware
app.use(express.json())
// express.urlencoded({ extended: false }) is used to parse simple form data and convert it into req.body so we can use it in our code.
app.use(express.urlencoded({extended:false}))

//routes
app.use('/api/products', routes)


// home page route
app.get('/', (req, res) => {
  res.send('Hello Ajeet')
})

// connected to the DataBase and started the app.
mongoose.connect(dbUrl)
  .then(() => {
    app.listen(3000, () => {
    console.log('Server is running on http://localhost:3000')
    })
    console.log('Connected!')})
  .catch(() => console.log('Not Connected!'))





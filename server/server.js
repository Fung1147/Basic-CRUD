// 1 
const express = require("express");
const app = express();
const morgan = require("morgan");
const bodyParser = require("body-parser");
const cors = require('cors')
const {readdirSync} = require('fs')

// const product = require('./routes/product')
// const auth = require('./routes/auth')

// 4 Middlewares
app.use(morgan("dev"));
app.use(bodyParser.json());
app.use(cors())

// 3 Route
// app.use('/api', product)
// app.use('/api', auth)

readdirSync('./routes').map((item)=> app.use('/api', require('./routes/' + item)))

// 2 Start server
app.listen(5001, () => console.log("Server is running on port 5001"));

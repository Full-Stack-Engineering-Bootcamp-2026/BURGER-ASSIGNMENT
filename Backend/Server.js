const express = require('express')
const Item = require("./models/items")
const Combo = require("./models/combo")
const Order = require("./models/order")
const cors = require('cors')
const app = express();
const sequelize = require("./utils/db")

const itemRouter = require("./routes/item.router")

app.use(cors())
app.use(express.json())

app.use('/api',itemRouter)

sequelize.sync().then(result=>{
    app.listen(3000,()=>{
    console.log("Server running on 3000");
    
})
}).catch(err=>{
    console.log("err"+err);
    
})

const express = require('express')
const router = express.Router()


const itemController = require("../controllers/item.cntroller")

const orderController = require("../controllers/order.controller")


router.get('/item/all', itemController.getAllItems);

router.post('/order/checkout',orderController.checkout)

router.get('/order/order-history',orderController.getOrderHistory)

router.get("/combos",orderController.getCombos)

router.get("/item/name",itemController.getFilterByName)




module.exports = router;
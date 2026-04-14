
const Item = require("../models/items");
const Combo = require("../models/combo")
const Order = require("../models/order")


const applyCombo = require("./comboLogic");


exports.checkout = async(req,res)=>{

    console.log("req : ",req.body);
    

    
    const {name,email,cart} = req.body;

    if(!cart || cart.length==0){
        res.json("Cart Empty")
    }

    console.log("cart : ",cart);
    

    const items = await Item.findAll();
    const combos = await Combo.findAll();


    const result = applyCombo(
        cart, items.map(item => item.toJSON() ),
        combos.map( combo => combo.toJSON())

    )

    const order = await Order.create({
        name,email,
        actualTotal :result.actualTotal, 
        optimizedTotal :result.optimizedTotal,
        appliedCombos :result.appliedCombos,
        items :cart,
    })

    console.log("res",order);
    

    return res.json({
        data: order
    })


}


exports.getOrderHistory = async(req,res)=>{
    const orders = await Order.findAll();
    res.json({data:orders})
}


exports.getCombos = async (req,res)=>{
    const combos = await Combo.findAll();

    return res.json({
        data: combos
    })
}
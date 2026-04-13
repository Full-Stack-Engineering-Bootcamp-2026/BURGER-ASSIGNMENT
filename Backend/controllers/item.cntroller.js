const Item = require("../models/items")


exports.getAllItems = async (req,res)=>{

    const category = req.query.category;
    const type =  req.query.type;

    let where ={};

    if(category){
        where.category=category.toUpperCase()
    }
    if(type){
        where.type = type.toUpperCase()
    }


    const data = await Item.findAll({where});
    
    res.json({data:data})
    

}


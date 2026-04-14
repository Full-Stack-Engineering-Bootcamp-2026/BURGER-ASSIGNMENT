const Item = require("../models/items")

const {Op} = require('sequelize')


exports.getAllItems = async (req,res)=>{

    const category = req.query.category;
    const type =  req.query.type;

    const name = req.query.name


    let where ={};

    if(name){

            where.name={
                [Op.like]:`${name}%`
            }

    }

    if(category){
        where.category=category.toUpperCase()
    }
    if(type){
        where.type = type.toUpperCase()
    }


    const data = await Item.findAll({where});
    
    res.json({data:data})
    

}


exports.getFilterByName = async (req,res)=>{

    let name = req.query.name || "";

    console.log(name);
    


    const data = await Item.findAll({
        where:{
            name:{
                [Op.like]:`${name}%`
            }
        }
    })

    res.json({
        data:data
    })



}


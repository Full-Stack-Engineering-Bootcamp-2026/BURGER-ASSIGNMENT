const {Sequelize} = require('sequelize')
const mysql = require('mysql2');


const sequelize = new Sequelize('shopdb', 'root','Root@1234',{
    dialect:"mysql",
    host:'localhost'
})

module.exports = sequelize;
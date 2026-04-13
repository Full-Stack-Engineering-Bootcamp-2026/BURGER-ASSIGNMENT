const {Sequelize,DataTypes} = require('sequelize');

const sequelize = require('../utils/db');

const Order = sequelize.define('order', {
 
  name: {
    type :DataTypes.STRING,
    allowNull: false
  },
  email: {
    type :DataTypes.STRING,
    allowNull: false
  },
  actualTotal: {
    type: DataTypes.DOUBLE,
    allowNull: false
  },
  optimizedTotal: {
    type: DataTypes.DOUBLE,
    allowNull: false
  },
  appliedCombos: {
    type: DataTypes.JSON
  },
  items:{
    type:DataTypes.JSON,
    allowNull:false
  },
  
});

module.exports = Order;
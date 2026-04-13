const {Sequelize,DataTypes} = require('sequelize');

const sequelize = require('../utils/db');

const Item = sequelize.define('item', {
  id: {
    type: DataTypes.INTEGER,
    allowNull: false,
    primaryKey: true
  },
  name: {
    type :DataTypes.STRING,
    allowNull: false
  },
  price: {
    type: DataTypes.DOUBLE,
    allowNull: false
  },
  category: {
    type: DataTypes.STRING
  },
  type:{
    type:DataTypes.STRING
  },
  
});

module.exports = Item;
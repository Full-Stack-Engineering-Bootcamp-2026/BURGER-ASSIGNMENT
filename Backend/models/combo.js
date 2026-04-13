const {Sequelize,DataTypes} = require('sequelize');

const sequelize = require('../utils/db');

const Combo = sequelize.define('combo', {
  
  name: {
    type :DataTypes.STRING,
    allowNull: false
  },
   items: {
    type: DataTypes.JSON,
    allowNull:false
  },
  price: {
    type: DataTypes.DOUBLE,
    allowNull: false
  },
 
  
  
});

module.exports = Combo;
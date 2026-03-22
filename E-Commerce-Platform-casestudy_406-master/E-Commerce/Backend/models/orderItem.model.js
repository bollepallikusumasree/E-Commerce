const {DataTypes}=require('sequelize');
const sequelize=require('../config/db');

module.exports=sequelize.define('OrderItem',{
 orderId:DataTypes.INTEGER,
 productId:DataTypes.INTEGER,
 qty:DataTypes.INTEGER
});
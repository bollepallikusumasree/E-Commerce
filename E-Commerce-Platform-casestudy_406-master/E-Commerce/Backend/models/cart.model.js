const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');
const Product = require('./product.model');

const Cart = sequelize.define('Cart', {
    userId: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    productId: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    qty: {
        type: DataTypes.INTEGER,
        defaultValue: 1
    }
});


module.exports = Cart;

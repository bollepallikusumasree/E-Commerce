const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const Order = sequelize.define('Order', {
    userId: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    total: {
        type: DataTypes.FLOAT,
        allowNull: false
    },
    address: DataTypes.STRING,
    paymentMethod: DataTypes.STRING,
    status: {
        type: DataTypes.STRING,
        defaultValue: "Pending"
    }
});

module.exports = Order;

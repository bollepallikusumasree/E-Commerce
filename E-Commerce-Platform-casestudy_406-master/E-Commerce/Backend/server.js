const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const sequelize = require('./config/db');
const rateLimit = require('express-rate-limit');
const app = express();
const morgan=require('morgan');

app.use(cors({
    origin: 'http://localhost:4200',
    credentials:true
}));
app.use(helmet());
app.use(rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 100
}));
app.use(express.json());
app.use(express.json());

/* ================= SAFE SANITIZER (ADD HERE) ================= */

function sanitize(obj){

    if(typeof obj === 'string'){
      return obj.replace(/<[^>]*>?/gm,'');
    }
   
    if(typeof obj === 'object' && obj !== null){
      for(let k in obj){
        obj[k] = sanitize(obj[k]);
      }
    }
   
    return obj;
   }
   
   app.use((req,res,next)=>{
   
    if(req.body)
      req.body = sanitize(req.body);
   
    if(req.query)
      req.query = sanitize(req.query);
   
    next();
   
});

app.use(morgan('dev'));

require('./models/user.model');
require('./models/product.model');
require('./models/cart.model');
require('./models/wishlist.model');
require('./models/order.model');
require('./models/review.model');
require('./models/tokenBlacklist.model');
require('./models/orderItem.model');

app.use('/api/auth', require('./routes/auth.routes'));
app.use('/api/products', require('./routes/product.routes'));
app.use('/api/cart', require('./routes/cart.routes'));
app.use('/api/wishlist', require('./routes/wishlist.routes'));
app.use('/api/orders', require('./routes/order.routes'));
app.use('/api/reviews', require('./routes/review.routes'));
app.use('/api/users', require('./routes/user.routes'));

app.use(require('./middleware/error.middleware.js'));


const Cart = require('./models/cart.model');
const Product = require('./models/product.model');

const Order = require('./models/order.model');
const OrderItem = require('./models/orderItem.model');

Order.hasMany(OrderItem,{foreignKey:'orderId'});
OrderItem.belongsTo(Order,{foreignKey:'orderId'});


Cart.belongsTo(Product,{foreignKey:'productId'});
Product.hasMany(Cart,{foreignKey:'productId'});


sequelize.sync().then(()=>{
    app.listen(5000,()=>console.log("Server running"));
});

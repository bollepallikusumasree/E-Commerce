const router = require('express').Router();
const Order = require('../models/order.model');
const auth = require('../middleware/auth.middleware.js');
const role = require('../middleware/role.middleware.js');
const sequelize=require('../config/db');
const Product=require('../models/product.model');
const Cart=require('../models/cart.model');
const OrderItem=require('../models/orderItem.model');

/* ================= CUSTOMER ORDER HISTORY ================= */

router.get('/', auth, async(req,res)=>{

 const orders=await Order.findAll({
   where:{userId:req.userId},
   include:[OrderItem],
   order:[['createdAt','DESC']]
 });

 res.send(orders);

});

/* ================= SINGLE ORDER ================= */

router.get('/:id',auth,async(req,res)=>{

 const order=await Order.findOne({
   where:{
     id:req.params.id,
     userId:req.userId
   },
   include:[OrderItem]
 });

 res.send(order);

});

/* ================= PLACE ORDER ================= */

router.post('/',auth,async(req,res)=>{

 const t = await sequelize.transaction();

 try{

   if(!req.body.address || req.body.address.length < 5)
     return res.status(400).send("Invalid Address");

   if(!req.body.paymentMethod)
     return res.status(400).send("Payment required");

   const cart = await Cart.findAll({
     where:{userId:req.userId}
   });

   if(cart.length==0)
     return res.status(400).send("Cart empty");

   /* -------- STOCK CHECK -------- */

   for(let c of cart){

     const p = await Product.findByPk(c.productId);

     if(!p || p.stock < c.qty){
       await t.rollback();
       return res.status(400).send("Payment Failed");
     }

   }

   /* -------- STOCK DEDUCT -------- */

   for(let c of cart){

     const p = await Product.findByPk(c.productId);

     await p.update(
       {stock : p.stock - c.qty},
       {transaction:t}
     );

   }

   /* -------- CREATE ORDER -------- */

   const order = await Order.create({
     userId:req.userId,
     total:req.body.total,
     address:req.body.address,
     paymentMethod:req.body.paymentMethod,
     status:"Pending"
   },{transaction:t});

   /* -------- CREATE ORDER ITEMS -------- */

   for(let c of cart){

     await OrderItem.create({
       orderId:order.id,
       productId:c.productId,
       qty:c.qty
     },{transaction:t});

   }

   /* -------- CLEAR CART -------- */

   await Cart.destroy({
     where:{userId:req.userId},
     transaction:t
   });

   await t.commit();
   res.send(order);

 }
 catch(err){

   await t.rollback();
   res.status(400).send("Failed");

 }

});

/* ================= CUSTOMER CANCEL ORDER ================= */

router.put('/cancel/:id', auth, async(req,res)=>{

 const t=await sequelize.transaction();

 try{

   const order=await Order.findOne({
     where:{
       id:req.params.id,
       userId:req.userId
     }
   });

   if(!order)
     return res.status(404).json({message:"Order not found"});

   /* ---- RESTORE STOCK ---- */

   const items=await OrderItem.findAll({
     where:{orderId:req.params.id}
   });

   for(let i of items){

     const p=await Product.findByPk(i.productId);

     await p.update({
       stock:p.stock+i.qty
     },{transaction:t});

   }

   await order.update({
     status:"Cancelled"
   },{transaction:t});

   await t.commit();
   res.json({message:"Cancelled"});

 }
 catch(err){

   await t.rollback();
   res.status(400).send("Failed");

 }

});

/* ================= ADMIN VIEW ALL ================= */

router.get('/admin/all', auth, role('admin'), async(req,res)=>{

 const orders = await Order.findAll({
   include:[OrderItem]
 });

 res.json(orders);

});

/* ================= ADMIN STATUS UPDATE ================= */

router.put('/admin/status/:id', auth, role('admin'), async(req,res)=>{

 if(!["Pending","Shipped","Delivered"]
 .includes(req.body.status))
   return res.status(400).send("Invalid");

 const updated = await Order.update(
   {status:req.body.status},
   {where:{id:req.params.id}}
 );

 if(!updated[0])
   return res.status(404).json({message:"Order not found"});

 res.json({message:"Status Updated"});

});

module.exports = router;
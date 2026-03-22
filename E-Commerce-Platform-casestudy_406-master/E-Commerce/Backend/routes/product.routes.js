const router = require('express').Router();
const Product = require('../models/product.model');
const auth = require('../middleware/auth.middleware.js');
const role = require('../middleware/role.middleware.js');
const { Op } = require('sequelize');
const Cart=require('../models/cart.model');
const Wishlist=require('../models/wishlist.model');
const Review=require('../models/review.model');
const sequelize=require('../config/db');
const upload=require('../middleware/upload.middleware');

/* ================= ADMIN CREATE ================= */
router.post('/',auth,role('admin'),
 upload.single('image'),
 async(req,res)=>{

 const p=await Product.create({
   ...req.body,
   image:req.file?.filename
 });

 res.send(p);
});

/* ================= ADMIN UPDATE ================= */
router.put('/:id', auth, role('admin'), async(req,res)=>{
 const exists=await Product.findByPk(req.params.id);
 if(!exists) return res.status(404).send("Not found");

 await Product.update(req.body,{where:{id:req.params.id}});
 res.json({message:"Updated"});
});

/* ================= ADMIN DELETE ================= */
router.delete('/:id', auth, role('admin'), async(req,res)=>{

 const t=await sequelize.transaction();

 try{

  await Cart.destroy({where:{productId:req.params.id},transaction:t});
  await Wishlist.destroy({where:{productId:req.params.id},transaction:t});
  await Review.destroy({where:{productId:req.params.id},transaction:t});

  await Product.destroy({where:{id:req.params.id},transaction:t});

  await t.commit();
  res.json({message:"Deleted"});
 }
 catch(err){
  await t.rollback();
  res.status(400).send("Failed");
 }

});

/*VERY IMPORTANT*/
/* ================= GET BY ID ================= */
router.get('/:id',async(req,res)=>{

 const product=await Product.findByPk(req.params.id);

 if(!product)
  return res.status(404).send("Not found");

 res.send(product);

});

/* ================= PUBLIC LIST ================= */
router.get('/',async(req,res)=>{

 const {search,category,page=1,limit=5}=req.query;

 let where={};

 if(search)
   where.name={ [Op.like]:`%${search}%` };

 if(category)
   where.category=category;

 const products=await Product.findAll({
   where,
   limit:parseInt(limit),
   offset:(page-1)*limit
 });

 res.send(products);
});

module.exports = router;
const router = require('express').Router();
const Cart = require('../models/cart.model');
const auth = require('../middleware/auth.middleware.js');
const role = require('../middleware/role.middleware.js');
const Product=require('../models/product.model');

router.get('/admin/all', auth, role('admin'), async(req,res)=>{
    const carts = await Cart.findAll();
    res.json(carts);
});

router.get('/', auth, async(req,res)=>{
    const items=await Cart.findAll({
    where:{userId:req.userId},
    include:[Product]
    });

    res.json(items);
});

router.post('/',auth,async(req,res)=>{

    const product=await Product.findByPk(req.body.productId);

    if(product.stock<req.body.qty)
        return res.status(400).json({message:"Out of stock"});

    const exists=await Cart.findOne({
        where:{
            userId:req.userId,
            productId:req.body.productId
        }
    });

    if(exists){
        await Cart.update(
            {qty:exists.qty+req.body.qty},
            {where:{id:exists.id}}
        );
        return res.json({message:"Updated"});
    }

    const item=await Cart.create({
        userId:req.userId,
        productId:req.body.productId,
        qty:req.body.qty
    });

    res.json(item);
});

/* DELETE */
router.delete('/:id', auth, async(req,res)=>{

    const deleted = await Cart.destroy({
        where:{
            id:req.params.id,
            userId:req.userId
        }
    });

    if(!deleted)
        return res.status(404).json({message:"Item not found"});

    res.json({message:"Deleted"});
});

/* UPDATE */
router.put('/:id', auth, async(req,res)=>{

    const updated = await Cart.update(
        { qty:req.body.qty },
        {
            where:{
                id:req.params.id,
                userId:req.userId
            }
        }
    );

    if(!updated[0])
        return res.status(404).json({message:"Item not found"});

    res.json({message:"Updated"});
});

module.exports = router;
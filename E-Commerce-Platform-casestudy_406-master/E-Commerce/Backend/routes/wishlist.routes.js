const router = require('express').Router();
const Wishlist = require('../models/wishlist.model');
const auth = require('../middleware/auth.middleware.js');

router.get('/', auth, async(req,res)=>{
    const items = await Wishlist.findAll({where:{userId:req.userId}});
    res.json(items);
});

router.post('/',auth,async(req,res)=>{

    const exists=await Wishlist.findOne({
        where:{
            userId:req.userId,
            productId:req.body.productId
        }
    });

    if(exists) return res.json({message:"Exists"});

    const item=await Wishlist.create({
        userId:req.userId,
        productId:req.body.productId
    });

    res.json(item);
});

router.delete('/:id',auth,async(req,res)=>{

    const deleted = await Wishlist.destroy({
        where:{
            id:req.params.id,
            userId:req.userId
        }
    });

    if(!deleted)
        return res.status(404).json({message:"Item not found"});

    res.json({message:"Deleted"});
});

module.exports = router;
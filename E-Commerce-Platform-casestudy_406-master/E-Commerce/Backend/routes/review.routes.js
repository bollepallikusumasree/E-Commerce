const router = require('express').Router();
const Review = require('../models/review.model');
const auth = require('../middleware/auth.middleware.js');
const role = require('../middleware/role.middleware.js');

router.get('/admin/all', auth, role('admin'), async(req,res)=>{
    const reviews = await Review.findAll();
    res.send(reviews);
});

router.delete('/admin/:id', auth, role('admin'), async(req,res)=>{
    await Review.destroy({where:{id:req.params.id}});
    res.send("Deleted");
});

router.get('/product/:id', async(req,res)=>{
    const reviews = await Review.findAll({where:{productId:req.params.id}});
    res.send(reviews);
});

router.post('/',auth,async(req,res)=>{

    if(req.body.rating<1 || req.body.rating>5)
        return res.status(400).send("Rating 1-5");

    const review=await Review.create({
        userId:req.userId,
        productId:req.body.productId,
        rating:req.body.rating,
        comment:req.body.comment
    });

    res.send(review);
});

router.put('/:id',auth,async(req,res)=>{

    await Review.update(
        req.body,
        {
            where:{
                id:req.params.id,
                userId:req.userId
            }
        }
    );

    res.send("Updated");
});

router.delete('/:id', auth, async(req,res)=>{
    await Review.destroy({
        where:{
            id:req.params.id,
            userId:req.userId
        }
    });
    res.send("Deleted");
});

module.exports = router;

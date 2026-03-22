const router = require('express').Router();
const User = require('../models/user.model');
const auth = require('../middleware/auth.middleware.js');
const bcrypt=require('bcryptjs')

router.get('/profile', auth, async(req,res)=>{
    const user = await User.findByPk(req.userId);
    res.send(user);
});

router.put('/profile', auth, async(req,res)=>{
    await User.update(req.body,{where:{id:req.userId}});
    res.send("Updated");
});

router.put('/change-password',auth,async(req,res)=>{

    const user=await User.findByPk(req.userId);

    const valid=await bcrypt.compare(
        req.body.currentPassword,
        user.password
    );

    if(!valid) return res.status(400).send("Wrong");

    const hash=await bcrypt.hash(req.body.newPassword,10);

    await User.update(
        {password:hash},
        {where:{id:req.userId}}
    );

    res.send("Password changed");
});

module.exports = router;

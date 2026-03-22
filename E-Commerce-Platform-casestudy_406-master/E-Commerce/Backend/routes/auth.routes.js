const router = require('express').Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/user.model');
const Blacklist = require('../models/tokenBlacklist.model');
const auth = require('../middleware/auth.middleware');

const SECRET="secret";

/* REGISTER */
router.post('/register', async(req,res)=>{

    const {name,email,password,phone,address} = req.body;

    if(!name || !email || !password)
        return res.status(400).send("All fields required");

    const regex=/^\S+@\S+\.\S+$/;
    if(!regex.test(email))
        return res.status(400).send("Invalid Email");

    if(password.length<6)
        return res.status(400).send("Weak Password");

    const exists = await User.findOne({where:{email}});
    if(exists) return res.status(400).send("Email exists");

    const hash = await bcrypt.hash(password,10);

    const user = await User.create({
        name,email,password:hash,phone,address,role:'customer'
    });

    res.send(user);
});

/* LOGIN */
router.post('/login', async(req,res)=>{

    const user = await User.findOne({where:{email:req.body.email}});
    if(!user) return res.status(400).send("Invalid Credentials");

    const valid = await bcrypt.compare(req.body.password,user.password);
    if(!valid) return res.status(400).send("Invalid Credentials");

    const accessToken = jwt.sign(
        {id:user.id,role:user.role},
        SECRET,
        {expiresIn:"15m"}
    );

    const refreshToken = jwt.sign(
        {id:user.id},
        SECRET,
        {expiresIn:"7d"}
    );

    res.send({token:accessToken,refreshToken});
});

/* REFRESH */
router.post('/refresh',async(req,res)=>{

    jwt.verify(req.body.refreshToken,SECRET,(err,decoded)=>{
        if(err) return res.status(401).send("Invalid");

        const token = jwt.sign(
            {id:decoded.id},
            SECRET,
            {expiresIn:"15m"}
        );

        res.send({token});
    });
});

/* LOGOUT */
router.post('/logout',auth,async(req,res)=>{
    const token=req.headers['authorization'].split(" ")[1];
    await Blacklist.create({token});
    res.send("Logged out");
});

module.exports=router;
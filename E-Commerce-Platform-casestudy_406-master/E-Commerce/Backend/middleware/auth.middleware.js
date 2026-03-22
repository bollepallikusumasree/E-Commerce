const jwt = require('jsonwebtoken');
const Blacklist = require('../models/tokenBlacklist.model');

module.exports = async function(req,res,next){

    const header = req.headers['authorization'];
    if(!header) return res.status(403).send("No token");

    const token = header.split(" ")[1];

    const blacklisted = await Blacklist.findOne({where:{token}});
    if(blacklisted) return res.status(401).send("Logged out");

    jwt.verify(token,"secret",(err,decoded)=>{
        if(err) return res.status(401).send("Unauthorized");

        req.userId = decoded.id;
        req.userRole = decoded.role;
        next();
    });
}
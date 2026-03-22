module.exports = function(role){
    return (req,res,next)=>{
        if(req.userRole !== role){
            return res.status(403).send("Access denied");
        }
        next();
    }
}

function checkAuthenticated(req,res,next){
    console.log("Authenticated:", req.isAuthenticated());
  console.log("User:", req.user);
if(req.isAuthenticated()){
        return next()
    }
    res.status(401).json({message:"Please Log In First"})
}

function checkTeacher (req,res,next){

if (!req.isAuthenticated()) {
    return res.status(401).json({ message: "Please Log In First" });
  }
if(req.user.role ==="teacher") return next();
return res.status(403).json({message :"Teacher access required"})
}

function checkAdmin(req, res, next){
if (!req.isAuthenticated()) {
    return res.status(401).json({ message: "Please Log In First" });
  }
    if(req.user.role==="admin") return next();

    res.status(403).json({message :"Admin access required"})
};

module.exports = {checkAuthenticated, checkTeacher, checkAdmin}
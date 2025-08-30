const jwt= require('jsonwebtoken')
const secret_key = process.env.SECRET_KEY;
const authUser= (req,res,next)=>{
    try {
        const token = req.headers.authorization?.split(" ")[1]; // 
    
        if (!token) {
          return res.status(401).json({ message: "No token provided" });
        }
    
        const decoded = jwt.verify(token, secret_key);
        req.user=decoded
        console.log(req.user)
        next()
    }
    catch (err) {
    res.status(401).json({ message: "Invalid token", error: err.message });
    console.log(err)
    }
}
module.exports={authUser}
const JWT_SECRET = require('./config');
const jwt = require("jsonwebtoken");

const authMiddleware = (req,res,next) =>{
    const authheader = req.headers.authorization;
    
    if(!authheader || !authheader.startsWith('Bearer ')){
        return res.status(403).json({
            msg: "unathorized 1"
        });
    }

    const token = authheader.split(" ")[1];
    console.log(token + " " +JWT_SECRET);
  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    console.log(decoded);
    req.userId = decoded.userId;
    next();
  } catch (err) {
    return res.status(401).json({ msg: "Invalid token" });
  }
}

module.exports = authMiddleware;
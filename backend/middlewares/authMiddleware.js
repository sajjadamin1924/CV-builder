const jwt = require("jsonwebtoken");
const User = require("../models/User"); 

// Protect routes middleware
const protect = async (req, res, next) => {
    try {
      // Get token from header
       let token = req.headers.authorization
    if (token && token.startsWith("Bearer")) {
        token = token.split(" ")[1]
         const decoded = jwt.verify(token, process.env.JWT_SECRET);
         req.user = await User.findById(decoded.userId).select("-password");
          next();
    }else {
        res.status(401).json({ message: "Not authorized,  no token" });
    }  
     
    } catch (error) {
      res.status(401).json({ message: "token failed, error:error.message" });
    }
  };

 

module.exports = { protect };

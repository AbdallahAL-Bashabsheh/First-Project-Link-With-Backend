const jwt = require('jsonwebtoken');

exports.adminAuth = async (req,res,next) => {
    const token = req.headers.auth

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = decoded;
        if(req.user.role === "admin"){
            next();
        }else {
            return res.status(403).json({message: "Access denied"})
        }

    } catch (error) {
        res.status(401).json({message: "Unauthorized"});
    }
}
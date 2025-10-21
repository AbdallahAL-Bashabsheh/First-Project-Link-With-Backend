const jwt = require('jsonwebtoken')

exports.userAuth = async (req,res,next) =>{
    const token = req.headers.auth
    try {
        const decoded = jwt.verify(token,process.env.JWT_SECRET);
        req.user = decoded;
        next();

    } catch (error) {
        res.status(401).json({message: 'Unauthorized'})
    }
}
import jwt from "jsonwebtoken";

/*const userAuth = async (req, res, next) => {
    const {token} = req.headers;

    if (!token) {

        return res.json({success: false, message: 'Unauthorized, please login'});
    }
    try{
        const tokenDecode = jwt.verify(token, process.env.JWT_SECRET);
        
        if(tokenDecode.id) {
            req.body.userId = tokenDecode.id;
        }
        else {
            return res.json({success: false, message: 'Unauthorized, please login'})
        }
        next();

    }catch(error) {
        res.json({success: false, message: error.message})
    }
}*/
const userAuth = async (req, res, next) => {
    const { token } = req.headers;

    if (!token) {
        return res.status(401).json({ success: false, message: 'Unauthorized, please login' });
    }
    
    try {
        const tokenDecode = jwt.verify(token, process.env.JWT_SECRET);
        
        if (tokenDecode.id) {
            
            
            if (!req.body) {
                req.body = {};
            }
            
            req.body.userId = tokenDecode.id;
            next();
        } else {
            return res.status(401).json({ success: false, message: 'Unauthorized, please login' });
        }
    } catch (error) {
        console.error("Token verification error:", error.message);
        return res.status(401).json({ success: false, message: error.message });
    }
};

export default userAuth;
import rateLimit from "../config/upstash.js"

const rateLimiter = async (req, res, next) =>{
    try{
        const {success} = await rateLimit.limit("my-limit-key");
        if(!success) return res.status(429).json({messsage: "too many request"});
        next()
    } catch(error){
        console.error(error);
        next(error);
    }
}

export {rateLimiter};
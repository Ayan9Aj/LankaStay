import isOwner from "../middlewares/isowner.js";


function isOwner(req, res, next) {
    if (req.user && req.user.role === "owner") {
        return next();
    }

    return res.status(401).json({
        success: false,
        message: "Unauthorized: Owner access required"
    });
}

export default isOwner;

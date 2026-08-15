const jwt = require("jsonwebtoken");
const ApiError = require("../utils/ApiError");
const User = require("../models/User");
function authMiddleware(req, res, next) {
  const authHeader = req.headers.authorization;
  if (!authHeader) {
    throw new ApiError(401, "authHeader is missing");
  } else {
    const parts = authHeader.split(" ");
    const bearer = parts[0];
    const token = parts[1];
    if (bearer !== "Bearer") {
      throw new ApiError(401, "invalid authorization format");
    }
    if (!token) {
      throw new ApiError(401, "token missing");
    } else {
      try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    const user = await User.findById(decoded.userId).select("-password");

    if(!user){
        throw new ApiError(401, "user no longer exists");
    }

    req.user = user;

    next();
}
catch(error) {
    throw new ApiError(401, "invalid or expired token");
}
    }
  }
}
module.exports = authMiddleware;

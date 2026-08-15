const ApiError = require("./src/utils/ApiError");

const err = new ApiError(404, "Movie not found");

console.log(err);
console.log(err.message);
console.log(err.statusCode);
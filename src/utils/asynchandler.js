function asyncHandler(fn) {
return function(req,res,next){
   Promise.resolve(fn(req,res)).catch(next);
}
}
module.exports=asyncHandler;

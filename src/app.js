//Only one job. Configure Express.
// Things like:

// express.json()
// routes
// middleware

const express = require("express");

const app = express();
const errorHandler=require("./middleware/errorHandler");
// app.use((req,res,next)=>{
//      console.log("Middleware 1");
    
// });
// app.use((req, res, next) => {
//     console.log("Middleware 2");
//     next();
// });
const authRoutes=require("./routes/authRoutes");
const movieRoutes = require("./routes/movieRoutes");
// const errorHandler = require("./middleware/errorHandler");
app.use(express.json());
app.use("/auth",authRoutes);
app.use(movieRoutes);

app.use(errorHandler);
// Routes will come here later

module.exports = app;
//Only one responsibility: Start the server.
require("dotenv").config();//we have to load dotenv cause all the imp credential like mongoDB uri is inside process.env so we have to load it before
const app = require("./app");
const connectDB = require("./config/db");
connectDB();
app.listen(3001, () => {
    console.log("Server is running on port 3001");
});
// (or server.js, main entry file)
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

// define routes
const userRoutes = require("./routes/userRoutes");
const blogRoutes = require("./routes/blogRoutes");

 
const app = express();
// middlewares
app.use(cors());
app.use(express.json());

// API routes
app.use("/api/users", userRoutes);
app.use("/api/blogs", blogRoutes);

// root endpoint
app.get("/", (req,res) => {
    res.send("Blog backend API running");
});

// connect to db and start server
mongoose.connect(process.env.MONGOURL)
.then(()=>{
    console.log("Mongo DB connected");
    app.listen(process.env.PORT, ()=>
    console.log(`server running on port ${process.env.PORT}`));
})
.catch((err)=> console.error("DB Connection Error:", err));

const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");

const app = express();

const PORT = 3000;
const MONGO_URL = "mongodb://localhost:27017/library-management"


app.use(cors());
app.use(express.json());

function connectToDB(url){
    try{
        mongoose.connect(url);
        console.log("Connected to Database..");
    }
    catch{
        console.log("Could not connect to Database..")
    }
}

connectToDB(MONGO_URL);


app.use("/api/books", require("./routes/bookRoutes"));

app.use("/api/auth", require("./routes/auth"));


app.listen(PORT,()=>{
    console.log(`Server is running on port: ${PORT}`)
})
const express = require("express");  //imports express package

const app = express();

app.get("/",function(req,res){
    res.send("Server running");
});

app.listen(3000, function(){
    console.log("Server is running on port 3000");
});
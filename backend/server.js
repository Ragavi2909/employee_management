const express = require("express"); //importimg express
const app = express(); //express application
app.use(express.json()); //middleware

app.post("/employees",function(req,res){
    console.log(req.body);
    res.send("Employee received");
});

app.listen(3000,function(){
    console.log("server is running on port 3000");
});
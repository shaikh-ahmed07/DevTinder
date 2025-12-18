const express = require('express');

const app = express();

app.get("/user",(req,res)=> {
    res.send({Name:"Ahmed",Age : "21"})
})

app.post("/user", (req, res) => {
    res.send("USER DETAILS HAVE BEEN SAVED")
})
app.delete("/user", (req, res) => {
    res.send("User data deleted")
})
app.listen(7777, () => {
    console.log("port is running on server 7777")
})
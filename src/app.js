const express = require('express');

const app = express();

app.use("/test",(req,res)=> {
    res.send("hey there")
})

app.use("/pass",(req, res) => {
    res.send("123ahmed$")
})

app.listen(7777, () => {
    console.log("port is running on server 7777")
})
const express = require('express');

const app = express();

app.use("/user", (req, res, next) => {
    console.log("response-1")
    next();

},
    (req, res,next) => {
        // res.send("response-2")
        console.log("response-2")
        next();

    },
    (req, res) => {
        console.log("response-3")
    res.send("response-3")
})
app.listen(7777, () => {
    console.log("port is running on server 7777")
})
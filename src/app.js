const express = require('express');
const connectDB = require("./config/database")
const app = express();
const User = require("./model/user");


app.post("/signup", async (req, res) => {
    const user = new User({
        FirstName: "juveria",
        LastName: "Mohammed",
        Email: "juveriamete@gmai.com",
        Age: "22",
        Gender: "female",
    });
    try {
    await user.save();
    res.send("user data saved to database");
} catch (err) {
    res.status(400).send("Error saving user data");
}

});

connectDB()
.then(() => {
        console.log("connection successful");
    app.listen(7777, () => {
        console.log("port is running on server 7777")
    });
})
 .catch((err) => {
    console.log("connection unsucessfull")
})



const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
    FirstName: {
        type: String,
    },
    LastName: {
        type: String,

    },
    Email: {
        type: String,

    },
    Age: {
        type: Number,
    },
    Gender: {
        type: String,
    },
});

module.exports = mongoose.model("User", userSchema);
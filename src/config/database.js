const mongoose = require("mongoose");

const connectDB = async () => {
    await mongoose.connect(
        "mongodb+srv://namasteDev:GK32OvnZpdtpCfU5@namastenode.yw5vizz.mongodb.net/DevTinder"
    );
};


module.exports = connectDB;
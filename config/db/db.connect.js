const mongoose = require('mongoose')

const connectDB = async () => {
    try {
        await mongoose.connect("mongodb://127.0.0.1:27017/myCrud")
        console.log("Mongodb Connected Successfully")
    }
    catch(err) {
        console.error("Mongodb Connection error", err.message)
        process.exit(1)
    }
}

module.exports = connectDB
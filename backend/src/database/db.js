const mongoose = require("mongoose");

async function connectDatabase(){
    try{
        await mongoose.connect(process.env.MONGO_URI);
        console.log("connect to db");
    }catch(err){
        console.log("cannot connect to db");
        process.exit(1);
    }
}

module.exports = connectDatabase;
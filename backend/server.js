require("dotenv").config();
const app = require("./src/app");
const connectDatabase = require("./src/database/db");
const PORT = process.env.PORT || 3001;

connectDatabase().then(()=>{
    app.listen(PORT,()=>{
        console.log(`server is running on ${PORT}`);
    })
})


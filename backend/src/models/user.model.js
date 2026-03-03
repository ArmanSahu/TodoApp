const mongoose = require("mongoose");
const {hashPassword,verifyPassword} = require("../utils/password");
const {Schema,model} = mongoose;


const UserSchema = new Schema({
    email:{
        type: String,
        unique: true,
        required: true
    },
    username:{
        type: String,
        required: true,
        min: 4,
        max: 20
    },
    password:{
        type: String,
        required: true,
        select: false
    }
},{timestamps:true});

UserSchema.pre("save",async function(){
    if(!this.isModified("password")){
        return;
    }
    this.password = await hashPassword(this.password);
    return;
});

UserSchema.methods.comparePassword = async function(password){
    return await verifyPassword(password,this.password);
};

const userModel = model("users",UserSchema);

module.exports = userModel;
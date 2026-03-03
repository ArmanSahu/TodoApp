const mongoose = require("mongoose");
const {Schema,model} = mongoose;
const ObjectId = mongoose.Schema.Types.ObjectId;

const TodoSchema = new Schema({
    userId:{
        type: ObjectId,
        required : true,
        index : true,
        ref:"users"
    },
    title:{
        type: String,
        required : true,
        trim : true
    },
    status:{
        type: String,
        enum : ["incomplete","complete"],
        default: "incomplete"
    }
},{timestamps:true});

TodoSchema.index({userId:1,status:1});

const todoModel = model("todos",TodoSchema);

module.exports = todoModel;
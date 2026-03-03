const todoModel = require("../models/todo.model");

/** 
* - POST /api/todo/
* - GET /api/todo/
* - PUT /api/todo
* - DELETE /api/todo
**/

async function createTodo(req,res){
    const userId = req.userId;
    const title = req.body.title;

    if (!title) {
        return res.status(400).json({ message: "Title is required" });
    }

    try{
        const todo = await todoModel.create({
            userId,
            title
        });
        res.status(201).json({
            message:"todo created successfully",
            todo
        });
    }catch(err){
        return res.status(500).json({message:"Internal server error"});
    }
}

async function getTodos(req,res){
    const userId = req.userId;
    try{
        const todos = await todoModel.find({userId}).sort({createdAt : -1 });
        res.status(200).json({todos}); 
    }catch(err){
        return res.status(500).json({message:"Internal server error"});
    }
}

async function updateTodo(req,res){
    const userId  = req.userId;
    const todoId = req.params.id;
    const {title,status} = req.body;
    try{
        const todo = await todoModel.findById(todoId);
        if(!todo){
            return res.status(404).json({ message: "Todo not found" });
        }
        if(todo.userId.toString() !== userId){
            return res.status(403).json({message:"Unauthorized data" });
        }
        if(status && !["incomplete","complete"].includes(status)){
            return res.status(400).json({ message: "Invalid status value" });
        }
        todo.title = title ? title.trim() : todo.title;
        todo.status = status ? status : todo.status;
        await todo.save();
        res.status(200).json({message:"Todo updated",todo});
    }catch(err){
        return res.status(500).json({message:"Internal server error"});
    }
}
async function deleteTodo(req,res){
    const userId = req.userId;
    const todoId = req.params.id;
    try{
        const todo = await todoModel.findOneAndDelete({
            _id: todoId,
            userId
        });

        if(!todo){
            return res.status(404).json({ message: "Todo not found" });
        }
        return res.status(200).json({message:"Todo deleted successfully",todo});
    }catch(err){
        return res.status(500).json({message:"Internal server error"});
    }
}

module.exports = {createTodo,getTodos,updateTodo,deleteTodo};



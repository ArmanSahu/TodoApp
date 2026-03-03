const express = require("express");
const {createTodo,getTodos,updateTodo,deleteTodo} = require("../controllers/todo.controller")
const userValidation = require("../middlewares/user.validation");
const router = express.Router();

router.use(userValidation);

router.post("/",createTodo);
router.get("/",getTodos);
router.put("/:id",updateTodo);
router.delete("/:id",deleteTodo);

module.exports = router;
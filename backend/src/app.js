const express = require("express");
const cookieParser = require("cookie-parser");
const authRouter = require("./routes/auth.router");
const todoRouter = require("./routes/todo.router");

const app = express();
app.use(express.json());
app.use(cookieParser());

app.use("/api/auth",authRouter);
app.use("/api/todo",todoRouter)


module.exports = app;
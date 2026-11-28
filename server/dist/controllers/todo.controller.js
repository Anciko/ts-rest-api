import { Todo } from "../models/todo.model.js";
export const createTodo = async (req, res) => {
    try {
        const { title } = req.body;
        console.log(req.body);
        const newTodo = await Todo.create({
            title,
        });
        res.status(201).json({ message: "New Todo Added", data: newTodo });
    }
    catch (error) {
        console.log(error);
        res.status(500).json({ message: "Something went wrong." });
    }
};
export const getTodos = async (req, res) => {
    try {
        const todos = await Todo.find();
        res.status(201).json({ message: "Get All Todos", data: todos });
    }
    catch (error) {
        console.log(error);
        res.status(500).json({ message: "Something went wrong." });
    }
};
export const getTodo = async (req, res) => {
    try {
        const { id } = req.params;
        const todo = await Todo.findById(id);
        if (!todo) {
            res.status(404).json({ message: "Todo not found." });
            return;
        }
        res.status(200).json({ message: "Get Single Todo", data: todo });
    }
    catch (error) {
        console.log(error);
        res.status(500).json({ message: "Something went wrong." });
    }
};
export const updateTodo = async (req, res) => {
    try {
        const { id } = req.params;
        const { title } = req.body;
        if (typeof title !== "string" || !title.trim()) {
            res.status(400).json({ message: "Title is required." });
            return;
        }
        const updatedTodo = await Todo.findByIdAndUpdate(id, { title: title.trim() }, { new: true, runValidators: true });
        if (!updatedTodo) {
            res.status(404).json({ message: "Todo not found." });
            return;
        }
        res
            .status(200)
            .json({ message: "Todo is updated successfully.", data: updatedTodo });
    }
    catch (error) {
        console.log(error);
        res.status(500).json({ message: "Something went wrong." });
    }
};
export const deleteTodo = async (req, res) => {
    try {
        const { id } = req.params;
        await Todo.findByIdAndDelete(id);
        res.status(201).json({ message: "Todo is deleted successfully." });
    }
    catch (error) {
        console.log(error);
        res.status(500).json({ message: "Something went wrong." });
    }
};
//# sourceMappingURL=todo.controller.js.map
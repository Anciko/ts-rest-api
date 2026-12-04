import type { Request, Response } from "express";
import { Todo } from "../models/todo.model.ts";

export const getAllTodos = async (req: Request, res: Response) => {
    try {
        const todos = await Todo.find()
        res.status(200).json({
            data: todos,
            message: "Todos data fetched successfully."
        })
    } catch (error) {
        console.log(error);
        res.status(500).json({
            message: "Internal Server Error."
        })
    }
}

export const createTodo = async (req: Request, res: Response) => {
    try {
        const { title } = req.body;
        const newTodo = await Todo.create({ title })
        res.status(200).json({
            data: newTodo,
            message: "New Todo created successfully."
        })
    } catch (error) {
        console.log(error);
        res.status(500).json({
            message: "Internal Server Error."
        })
    }
}

export const updateTodo = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const { title } = req.body;
        const updatedTodo = await Todo.findByIdAndUpdate(id, { title }, { returnDocument: "after", runValidators: true })
        if (!updatedTodo) {
            return res.status(404).json({ message: 'Todo not found' });
        }
        res.status(200).json({
            data: updatedTodo,
            message: "Todo updated successfully."
        })
    } catch (error) {
        console.log(error);
        res.status(500).json({
            message: "Internal Server Error."
        })
    }
}

export const getTodo = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const todo = await Todo.findById(id);
        if (!todo) {
            return res.status(404).json({ message: 'Todo not found' });
        }
        res.status(200).json({
            data: todo,
            message: "Todo fetched successfully."
        })
    } catch (error) {
        console.log(error);
        res.status(500).json({
            message: "Internal Server Error."
        })
    }
}

export const deleteTodo = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const deletedTodo = await Todo.findByIdAndDelete(id)

        if (!deletedTodo) {
            return res.status(404).json({ message: 'Todo not found' });
        }

        res.status(200).json({
            data: deletedTodo,
            message: "Todo deleted successfully."
        })
    } catch (error) {
        console.log(error);
        res.status(500).json({
            message: "Internal Server Error."
        })
    }
}
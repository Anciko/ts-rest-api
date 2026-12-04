import { Router } from "express";
import { createTodo, deleteTodo, getAllTodos, getTodo, updateTodo } from "../controllers/todo.controller.ts";

const todoRouter = Router();

todoRouter.get('/', getAllTodos);
todoRouter.post('/', createTodo);
todoRouter.get('/:id', getTodo);
todoRouter.put('/:id', updateTodo);
todoRouter.delete('/:id', deleteTodo);

export default todoRouter;
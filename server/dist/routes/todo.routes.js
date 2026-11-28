import { Router } from "express";
import { createTodo, deleteTodo, getTodo, getTodos, updateTodo } from "../controllers/todo.controller.js";
const todoRouter = Router();
todoRouter.get('/', getTodos);
todoRouter.post('/', createTodo);
todoRouter.get('/:id', getTodo);
todoRouter.put('/:id', updateTodo);
todoRouter.delete('/:id', deleteTodo);
export default todoRouter;
//# sourceMappingURL=todo.routes.js.map
import type { Request, Response } from "express"
import { User } from "../models/user.model.ts";

export const register = async (req: Request, res: Response) => {
    const { name, email, password } = req.body;
    const checkUser = await User.findOne({ email });
    if (checkUser) {
        res.status(422).json({
            message: "Email already exists.",
            data: []
        })
    }

    const user = await User.create({ name, email, password });
    if (user) {
        res.status(201).json({
            message: "User Registration success.",
            data: user
        });
    } else {
        res.status(400);
        throw new Error("Something went wrong.");
    }
}

export const login = (req: Request, res: Response) => {

}

export const logout = (req: Request, res: Response) => {

}
import type { Request, Response } from "express";
import { User } from "../models/user.model.ts";
import generateToken from "../utils/generateToken.ts";
import asyncHandler from "../utils/asyncHandler.ts";

export const register = asyncHandler(async (req: Request, res: Response) => {
  const { name, email, password } = req.body;
  const checkUser = await User.findOne({ email });
  if (checkUser) {
    res.status(422).json({
      message: "Email already exists.",
      data: [],
    });
  }

  const user = await User.create({ name, email, password });
  if (user) {
    res.status(201).json({
      message: "User Registration success.",
      data: user,
    });
  } else {
    res.status(400);
    throw new Error("Something went wrong.");
  }
});

export const login = asyncHandler(
  async (req: Request, res: Response): Promise<void> => {
    const { email, password } = req.body;

    // Validate required fields
    if (
      typeof email !== "string" ||
      typeof password !== "string" ||
      !email.trim() ||
      !password
    ) {
      res.status(400).json({
        message: "Email and password are required.",
        data: null,
      });
      return;
    }

    const normalizedEmail = email.trim().toLowerCase();

    // Find user by email
    const existingUser = await User.findOne({
      email: normalizedEmail,
    });

    // Check email and password
    if (!existingUser || !(await existingUser.matchPassword(password))) {
      res.status(401).json({
        message: "Invalid email or password.",
        data: null,
      });
      return;
    }

    // Generate JWT and set HttpOnly cookie
    generateToken(res, existingUser._id);

    // Return safe user information
    res.status(200).json({
      message: "Login successful.",
      data: {
        _id: existingUser._id,
        name: existingUser.name,
        email: existingUser.email,
      },
    });
  },
);

export const logout = asyncHandler(async (req: Request, res: Response) => {
  res.cookie("token", "", {
    httpOnly: true,
    expires: new Date(0),
    secure: process.env.NODE_ENV === "production",
    sameSite: "none",
  });

  res.status(200).json({ message: "Logout successfully.." });
});

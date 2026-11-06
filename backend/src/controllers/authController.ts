import type { Request, Response } from "express";
import bcrypt from "bcryptjs";
import User from "../models/userModel.js";

export async function register(req: Request, res: Response) {
  try {
    const body = req.body ?? {};

    const name = body.name;
    const email = body.email;
    const password = body.password;

    // Validate name.
    if (typeof name !== "string" || !name.trim()) {
      res.status(400).json({
        success: false,
        message: "Name field is required",
      });
      return;
    }

    // Keep the remaining email, password and saving code here.

    // Validate email.
    if (typeof email !== "string" || !email.trim()) {
      res.status(400).json({
        success: false,
        message: "Email field is required",
      });
      return;
    }

    if(!email.includes('@'))
    {
        res.status(400).json(
            {
                status: false,
                 message: "Email must contain @", 
            }
        );
        return;
    }

    // Validate password.
    if (typeof password !== "string" || !password.trim()) {
      res.status(400).json({
        success: false,
        message: "Password field is required",
      });
      return;
    }

    // Check password length.
    if (password.length < 8) {
      res.status(400).json({
        success: false,
        message: "Password must contain at least 8 characters",
      });
      return;
    }

    // Remove extra spaces and convert email to lowercase.
    const userName = name.trim();
    const userEmail = email.trim().toLowerCase();

    // Check whether the email is already registered.
    const existingUser = await User.findOne({
      email: userEmail,
    });

    if (existingUser) {
      res.status(409).json({
        success: false,
        message: "Email already registered",
      });
      return;
    }

    // Hash the password.
    const hashedPassword = await bcrypt.hash(password, 10);

    // Save the user in MongoDB.
    const user = await User.create({
      name: userName,
      email: userEmail,
      password: hashedPassword,
    });

    // Send user details without the password.
    res.status(201).json({
      success: true,
      message: "User registered successfully",
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
      },
    });
  } 
  catch (error) 
  {
    // Handle duplicate email errors.
    if (
      error instanceof Error &&
      "code" in error &&
      error.code === 11000
    ) {
      res.status(409).json({
        success: false,
        message: "Email already registered",
      });
      return;
    }

    console.error(error);

    res.status(500).json({
      status: false,
      message: "Unable to register user",
    });
  }
}
    
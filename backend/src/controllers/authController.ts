import type { Request, Response } from "express";
import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import User from "../models/userModel.js";
import Role from "../models/RoleModel.js";

export async function register(req: Request, res: Response) {
  try {
    const body = req.body ?? {};

    const name = body.name;
    const email = body.email;
    const password = body.password;
    const roleId = body.roleId;

    // 1. Validate name
    if (typeof name !== "string" || !name.trim()) {
      res.status(400).json({
        success: false,
        message: "Name field is required",
      });
      return;
    }

    // 2. Validate email
    if (typeof email !== "string" || !email.trim()) {
      res.status(400).json({
        success: false,
        message: "Email field is required",
      });
      return;
    }

    if (!email.includes("@")) {
      res.status(400).json({
        success: false,
        message: "Email must contain @",
      });
      return;
    }

    // 3. Validate password
    if (typeof password !== "string" || !password.trim()) {
      res.status(400).json({
        success: false,
        message: "Password field is required",
      });
      return;
    }

    if (password.length < 8) {
      res.status(400).json({
        success: false,
        message: "Password must contain at least 8 characters",
      });
      return;
    }

    // 4. Validate roleId
    if (typeof roleId !== "string" || !roleId.trim()) {
      res.status(400).json({
        success: false,
        message: "Role field is required",
      });
      return;
    }
    // 6. Check role exists and is active
    const existingRole = await Role.findOne({
      _id: roleId,
      isActive: true,
    });

    if (!existingRole) {
      res.status(404).json({
        success: false,
        message: "Role not found or inactive",
      });
      return;
    }

    // 7. Normalize data
    const userName = name.trim();
    const userEmail = email.trim().toLowerCase();

    // 8. Check existing email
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

    // 9. Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // 10. Create user with Role ID
    const user = await User.create({
      name: userName,
      email: userEmail,
      password: hashedPassword,
      roleId: existingRole._id,
    });

    // 11. Success response
    res.status(201).json({
      success: true,
      message: "User registered successfully",
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        roleId: user.roleId,
        createdAt: user.createdAt,
        updatedAt: user.updatedAt,
      },
    });
  } 
  catch (error) 
  {
    // Mongoose validation error
    if (error instanceof mongoose.Error.ValidationError) 
      {
      res.status(400).json({
        success: false,
        message: error.message,
      });
      return;
    }
    console.error("Register Error:", error);

    res.status(500).json({
      success: false,
      message: "Unable to register user",
    });
  }
}

export async function getRegisteredUsers(req: Request, res: Response) 
{
    try 
    {
        // 1. Fetch all registered users
        const users = await User.find()
            .select("-password")
            .populate("roleId", "name");

        // 2. Check users available or not
        if (users.length === 0) 
        {
            res.status(200).json({
                success: true,
                message: "No registered users found",
                total: 0,
                data: [],
            });
            return;
        }

        // 3. Success response
        res.status(200).json({
            success: true,
            message: "Registered users fetched successfully",
            total: users.length,
            data: users,
        });
    } 
    catch (error) 
    {
        console.error("Get Registered Users Error:", error);

        res.status(500).json({
            success: false,
            message: "Unable to fetch registered users",
        });
    }
}

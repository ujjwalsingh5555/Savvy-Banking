
import type { Request, Response } from "express";
import bcrypt from "bcryptjs";
import User from "../models/userModel.js";

// ==========================================
// LOGIN CONTROLLER START
// ==========================================

export default async function login(
  req: Request,
  res: Response
) {
  try {
    // STEP 1: Get data from frontend
    const body = req.body ?? {};

    const email = body.email;
    const password = body.password;

    // STEP 2: Validate email
    if (typeof email !== "string" || !email.trim()) {
      res.status(400).json({
        success: false,
        message: "Email field is required",
      });
      return;
    }

    // STEP 3: Validate email format
    if (!email.includes("@")) {
      res.status(400).json({
        success: false,
        message: "Email must contain @",
      });
      return;
    }

    // STEP 4: Validate password
    if (typeof password !== "string" || !password.trim()) {
      res.status(400).json({
        success: false,
        message: "Password field is required",
      });
      return;
    }

    // STEP 5: Normalize email
    const userEmail = email.trim().toLowerCase();

    // STEP 6: Find user in MongoDB
    const user = await User.findOne({
      email: userEmail,
    }).select("+password");

    // STEP 7: Check whether user exists
    if (!user) {
      res.status(401).json({
        success: false,
        message: "Invalid email or password",
      });
      return;
    }

    // STEP 8: Compare password with MongoDB hash
    const isPasswordMatch = await bcrypt.compare(
      password,
      user.password
    );

    // STEP 9: Check password result
    if (!isPasswordMatch) {
      res.status(401).json({
        success: false,
        message: "Invalid email or password",
      });
      return;
    }

    // STEP 10: Send successful login response
    res.status(200).json({
      success: true,
      message: "Login successful",
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
      },
    });

    return;

  } catch (error) {
    // STEP 11: Handle server errors
    console.error("Login error:", error);

    res.status(500).json({
      success: false,
      message: "Unable to login user",
    });
  }
}

// ==========================================
// LOGIN CONTROLLER END
// ==========================================

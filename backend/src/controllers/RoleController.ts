import mongoose from "mongoose";
import type { Request, Response } from "express";

import Role from "../models/RoleModel.js";

// Create role.
export async function createRole(req: Request, res: Response) {
  try {
    const body = req.body ?? {};
    const name = body.name;
    const description = body.description;
    const isActive = body.isActive;
    // Validate role name.
    
    if (typeof name !== "string" || !name.trim()) {
      res.status(400).json({
        success: false,
        message: "Role name is required",
      });
      return;
    }

    // Validate description when provided.
    if (description !== undefined && typeof description !== "string") {
      res.status(400).json({
        success: false,
        message: "Description must be text",
      });
      return;
    }

    // Validate status when provided.
    if (isActive !== undefined && typeof isActive !== "boolean") {
      res.status(400).json({
        success: false,
        message: "isActive must be true or false",
      });
      return;
    }

    const roleName = name.trim();

    // Check whether the role already exists.
    const existingRole = await Role.findOne({
      name: roleName,
    });

    if (existingRole) {
      res.status(409).json({
        success: false,
        message: "Role name already exists",
      });
      return;
    }

    // Save the role in MongoDB.
    const role = await Role.create({
      name: roleName,
      description,
      isActive,
      createdAt: new Date(),
      updatedAt: new Date(),
    });

    res.status(201).json({
      success: true,
      message: "Role created successfully",
      data: role,
    });
  } catch (error) {
    // Handle duplicate role names.
    if (
      error instanceof Error &&
      "code" in error &&
      error.code === 11000
    ) {
      res.status(409).json({
        success: false,
        message: "Role name already exists",
      });
      return;
    }

    console.error(error);

    res.status(500).json({
      success: false,
      message: "Unable to create role",
    });
  }
}

// Get all roles.
export async function getRoles(req: Request, res: Response) {
  try {
    const roles = await Role.find().sort({
      createdAt: -1,
    });

    res.status(200).json({
      success: true,
      message: "Roles fetched successfully",
      data: roles,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Unable to fetch roles",
    });
  }
}

// Update role.
export async function updateRole(req: Request, res: Response) {
  try {
    const { id } = req.params;

    // Validate role ID.
    if (!mongoose.isObjectIdOrHexString(id)) {
      res.status(400).json({
        success: false,
        message: "Invalid role ID",
      });
      return;
    }

    const { name, description, isActive } = req.body ?? {};

    // Check whether any update field was provided.
    if (
      name === undefined &&
      description === undefined &&
      isActive === undefined
    ) {
      res.status(400).json({
        success: false,
        message: "Provide name, description, or isActive to update",
      });
      return;
    }

    // Validate role name when provided.
    if (name !== undefined) {
      if (typeof name !== "string" || !name.trim()) {
        res.status(400).json({
          success: false,
          message: "Role name cannot be empty",
        });
        return;
      }
    }

    // Validate description when provided.
    if (description !== undefined && typeof description !== "string") {
      res.status(400).json({
        success: false,
        message: "Description must be text",
      });
      return;
    }

    // Validate status when provided.
    if (isActive !== undefined && typeof isActive !== "boolean") {
      res.status(400).json({
        success: false,
        message: "isActive must be true or false",
      });
      return;
    }

    // Find the role.
    const role = await Role.findById(id);

    if (!role) {
      res.status(404).json({
        success: false,
        message: "Role not found",
      });
      return;
    }

    if (name !== undefined) {
      // Check for another role with the same name.
      const existingRole = await Role.findOne({
        name: name.trim(),
        _id: { $ne: id },
      });

      if (existingRole) {
        res.status(409).json({
          success: false,
          message: "Role name already exists",
        });
        return;
      }

      role.name = name.trim();
    }

    // Update only the provided fields.
    if (description !== undefined) {
      role.description = description;
    }

    if (isActive !== undefined) {
      role.isActive = isActive;
    }

    role.updatedAt = new Date();

    // Save the changes.
    await role.save();

    res.status(200).json({
      success: true,
      message: "Role updated successfully",
      data: role,
    });
  } catch (error) {
    // Handle duplicate role names.
    if (
      error instanceof Error &&
      "code" in error &&
      error.code === 11000
    ) {
      res.status(409).json({
        success: false,
        message: "Role name already exists",
      });
      return;
    }

    console.error(error);

    res.status(500).json({
      success: false,
      message: "Unable to update role",
    });
  }
}

// Delete role.
export async function deleteRole(req: Request, res: Response) {
  try {
    const { id } = req.params;

    // Validate role ID.
    if (!mongoose.isObjectIdOrHexString(id)) {
      res.status(400).json({
        success: false,
        message: "Invalid role ID",
      });
      return;
    }

    // Find and delete the role.
    const role = await Role.findByIdAndDelete(id);

    if (!role) {
      res.status(404).json({
        success: false,
        message: "Role not found",
      });
      return;
    }

    res.status(200).json({
      success: true,
      message: "Role deleted successfully",
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Unable to delete role",
    });
  }
}
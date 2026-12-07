import type { Request, Response } from "express";
import mongoose from "mongoose";
import RolePermission from "../models/Rolepermission.js";
import Role from "../models/RoleModel.js";
import Permission from "../models/Permission.js";


export async function createRolePermission(req: Request, res: Response) {

    try {
        // STEP 1: Get data from request body
        const body = req.body ?? {};
        const roleId = body.roleId;
        const permissionId = body.permissionId;
        // STEP 2: Validate role ID
        if (!roleId || !mongoose.isObjectIdOrHexString(roleId)) {
            res.status(400).json({
                success: false,
                message: "Valid role ID is required"
            });
            return;
        }
        // STEP 3: Validate permission ID
        if (!permissionId || !mongoose.isObjectIdOrHexString(permissionId)) {
            res.status(400).json({
                success: false,
                message: "Valid permission ID is required"
            });
            return;
        }


        // STEP 4: Check role exists or not
        const role = await Role.findOne({
            _id: roleId,
            isActive: true
        });

        if (!role) {
            res.status(404).json({
                success: false,
                message: "Active role not found"
            });
            return;
        }


        // STEP 5: Check permission exists or not
        const permission = await Permission.findOne({
            _id: permissionId,
            isActive: true
        });

        if (!permission) {
            res.status(404).json({
                success: false,
                message: "Active permission not found"
            });
            return;
        }


        // STEP 6: Check duplicate mapping
        const existingMapping = await RolePermission.findOne({
            roleId: roleId,
            permissionId: permissionId
        });

        if (existingMapping) {

            res.status(409).json({
                success: false,
                message: "Permission already assigned to this role"
            });

            return;
        }


        // STEP 7: Create role permission mapping

        const rolePermission = await RolePermission.create({
            roleId: roleId,
            permissionId: permissionId,
            isActive: true
        });


        // STEP 8: Return success response

        res.status(201).json({
            success: true,
            message: "Role permission mapping created successfully",
            data: rolePermission
        });


    } catch (error) {

        console.error("Role permission mapping error:", error);

        res.status(500).json({
            success: false,
            message: "Internal server error"
        });

    }

}
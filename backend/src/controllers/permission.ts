import type { Request, Response } from "express";
import Permission from "../models/Permission.js";

export async function createPermission(req: Request, res: Response) {

    try {

        // STEP 1: Get data from request body

        const body = req.body ?? {};
        const name = body.name;
        const code = body.code;
        const module = body.module;
        const description = body.description;
        const isActive = body.isActive;


        // STEP 2: Validate permission name
        if (typeof name !== "string" || !name.trim()) {
            res.status(400).json({
                success: false,
                message: "Permission name is required"
            });
            return;
        }


        // STEP 3: Validate permission code
        if (typeof code !== "string" || !code.trim()) {
            res.status(400).json({
                success: false,
                message: "Permission code is required"
            });
            return;
        }


        // STEP 4: Validate module
        if (typeof module !== "string" || !module.trim()) 
            {
            res.status(400).json({
                success: false,
                message: "Module is required"
            });

            return;
        }


        // STEP 5: Validate description

        if (
            typeof description !== "string" ||
            !description.trim()
        ) {

            res.status(400).json({
                success: false,
                message: "Description is required"
            });

            return;
        }


        // STEP 6: Check if status is provided

        if (isActive === undefined || isActive === null) {

            res.status(400).json({
                success: false,
                message: "Status is required"
            });

            return;
        }


        // STEP 7: Validate status type

        if (typeof isActive !== "boolean") {

            res.status(400).json({
                success: false,
                message: "Status must be true or false"
            });

            return;
        }


        // STEP 8: Normalize data

        const permissionName = name.trim();
        const permissionCode = code.trim().toLowerCase();
        const permissionModule = module.trim().toLowerCase();
        const permissionDescription = description.trim();


        


        // STEP 10: Check existing permission

        const existingPermission = await Permission.findOne({
            code: permissionCode
        });

        if (existingPermission) {

            res.status(409).json({
                success: false,
                message: "Permission code already exists"
            });

            return;
        }


        // STEP 11: Create permission

        const permission = await Permission.create({

            name: permissionName,
            code: permissionCode,
            module: permissionModule,
            description: permissionDescription,
            isActive: isActive

        });


        // STEP 12: Send success response

        res.status(201).json({
            success: true,
            message: "Permission created successfully",
            data: permission
        });


    } catch (error) {

        // Handle unexpected errors

        console.error("Permission Create Error:", error);

        res.status(500).json({
            success: false,
            message: "Unable to create permission"
        });
    }
}

export async function getAllPermissions(req: Request, res: Response) {

    try {

        // STEP 1: Fetch all permissions from database

        const permissions = await Permission.find();


        // STEP 2: Return success response

        res.status(200).json({
            success: true,
            message: "Permissions fetched successfully",
            data: permissions
        });


    } catch (error) {

        // STEP 3: Handle unexpected errors

        console.error("Permission Fetch Error:", error);

        res.status(500).json({
            success: false,
            message: "Unable to fetch permissions"
        });

    }

}
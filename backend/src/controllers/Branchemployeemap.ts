import type { Request, Response } from "express";
import mongoose from "mongoose";
import Branch from "../models/Branch.js";
import User from "../models/userModel.js";
import BranchAssignment from "../models/Branchasign.js";

// =====================================
// BRANCH ASSIGNMENT CONTROLLER START
// =====================================

export async function createBranchAssignment(req: Request,res: Response)
{
    try
    {
        // STEP 1: Receive data from frontend
        const branchId = req.body.branchId;
        const employeeId = req.body.employeeId;

        // STEP 2: Validate branch ID
        if (!branchId)
        {
            return res.status(400).json({
                success: false,
                message: "Please select a branch"
            });
        }

        // STEP 3: Validate employee ID
        if (!employeeId)
        {
            return res.status(400).json({
                success: false,
                message: "Please select an employee"
            });
        }

        // STEP 4: Check valid branch ObjectId
        if (!mongoose.Types.ObjectId.isValid(branchId))
        {
            return res.status(400).json({
                success: false,
                message: "Invalid branch ID"
            });
        }

        // STEP 5: Check valid employee ObjectId
        if (!mongoose.Types.ObjectId.isValid(employeeId))
        {
            return res.status(400).json({
                success: false,
                message: "Invalid employee ID"
            });
        }

        // STEP 6: Fetch branch from database
        const branch = await Branch.findById(branchId);

        if (!branch)
        {
            return res.status(404).json({
                success: false,
                message: "Branch not found"
            });
        }

        // STEP 7: Fetch employee from database
        const employee = await User.findById(employeeId);

        if (!employee)
        {
            return res.status(404).json({
                success: false,
                message: "Employee not found"
            });
        }

        // STEP 8: Check employee existing assignment
        const existingAssignment = await BranchAssignment.findOne({
            employeeId: employeeId
        });

        // STEP 9: Check employee already assigned
        if (existingAssignment)
        {
            // Fetch previously assigned branch
            const assignedBranch = await Branch.findById(
                existingAssignment.branchId
            );

            let assignedBranchName = "Unknown Branch";

            if (assignedBranch)
            {
                assignedBranchName = assignedBranch.branchName;
            }

            return res.status(409).json({
                success: false,
                message: employee.name +
                    " is already assigned to " +
                    assignedBranchName
            });
        }

        // STEP 10: Create new branch assignment
        const assignment = new BranchAssignment({
            branchId: branchId,
            employeeId: employeeId
        });

        // STEP 11: Save assignment in database
        await assignment.save();

        // STEP 12: Return success response
        return res.status(201).json({
            success: true,
            message: employee.name +
                " successfully assigned to " +
                branch.branchName,
            data: assignment
        });

    }
    catch (error)
    {
        console.log("error",error)
        console.error("Branch Assignment Error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to assign employee to branch"
        });
    }
}

// =====================================
// BRANCH ASSIGNMENT CONTROLLER END
// =====================================

// =====================================
// BRANCH GET CONTROLLER Start
// =====================================
// =====================================
// BRANCH ASSIGNMENT REPORT START
// =====================================

export async function getBranchAssignmentReport(req: Request,res: Response)
{
    try
    {
        // STEP 1: Fetch all branch assignments
        const assignments = await BranchAssignment
            .find().populate<{ branchId: { branchName: string } | null }>("branchId","branchName")
            .populate<{ employeeId: { name: string } | null }>("employeeId","name")
            .sort({ createdAt: -1 });


        // STEP 2: Check assignment records
        if (assignments.length === 0)
        {

            return res.status(200).json({
                success: true,
                message: "No branch assignment found",
                total: 0,
                data: []
            });
        }

        return res.status(200).json({
            success: true,
            message: "Branch assignment report fetched successfully",
            total: assignments.length,
            data: assignments
        });

    }
    catch (error)
    {
        console.error("Branch Assignment Report Error:", error);
        return res.status(500).json({
            success: false,
            message: "Unable to fetch branch assignment report"
        });
    }
}

// =====================================
// BRANCH ASSIGNMENT REPORT END
// =====================================


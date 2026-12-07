
import type { Request, Response } from "express";
import Branch from "../models/Branch.js";

export async function createBranch(req: Request, res: Response) {

    try {

        // STEP 1: Get data from request body

        const body = req.body ?? {};

        const branchName = body.branchName;
        const branchCode = body.branchCode;
        const address = body.address;
        const city = body.city;
        const district = body.district;
        const state = body.state;
        const pinCode = body.pinCode;
        const phone = body.phone;
        const email = body.email;
        const openingDate = body.openingDate;
        const isActive = body.isActive;


        // STEP 2: Validate branch name

        if (typeof branchName !== "string" || !branchName.trim()) {

            res.status(400).json({
                success: false,
                message: "Branch name is required"
            });

            return;
        }


        // STEP 3: Validate branch code

        if (typeof branchCode !== "string" || !branchCode.trim()) {

            res.status(400).json({
                success: false,
                message: "Branch code is required"
            });

            return;
        }


        // STEP 4: Validate branch address

        if (typeof address !== "string" || !address.trim()) {

            res.status(400).json({
                success: false,
                message: "Branch address is required"
            });

            return;
        }


        // STEP 5: Validate city

        if (typeof city !== "string" || !city.trim()) {

            res.status(400).json({
                success: false,
                message: "City is required"
            });

            return;
        }


        // STEP 6: Validate district

        if (typeof district !== "string" || !district.trim()) {

            res.status(400).json({
                success: false,
                message: "District is required"
            });

            return;
        }


        // STEP 7: Validate state

        if (typeof state !== "string" || !state.trim()) {

            res.status(400).json({
                success: false,
                message: "State is required"
            });

            return;
        }


        // STEP 8: Validate pin code

        if (typeof pinCode !== "string" || !pinCode.trim()) {

            res.status(400).json({
                success: false,
                message: "Pin code is required"
            });

            return;
        }
        if (!/^[1-9][0-9]{5}$/.test(pinCode.trim())) {
            res.status(400).json({
                success: false,
                message: "Enter a valid 6 digit pin code"
            });
            return;
        }

        // STEP 9: Validate phone (optional field)
        if (phone !== undefined && phone !== "") {
            if (
                typeof phone !== "string" ||
                !/^[0-9]{10}$/.test(phone.trim())
            ) {
                res.status(400).json({
                    success: false,
                    message: "Enter a valid 10 digit phone number"
                });
                return;
            }
        }
        // STEP 10: Validate email (optional field)
        if (email !== undefined && email !== "") {
            if (
                typeof email !== "string" ||
                !email.includes("@")
            ) {
                res.status(400).json({
                    success: false,
                    message: "Enter a valid email"
                });
                return;
            }
        }
        // STEP 11: Validate opening date
        if (typeof openingDate !== "string" || !openingDate.trim()) {
            res.status(400).json({
                success: false,
                message: "Opening date is required"
            });
            return;
        }
        const branchOpeningDate = new Date(openingDate);
        if (isNaN(branchOpeningDate.getTime())) {
            res.status(400).json({
                success: false,
                message: "Invalid opening date"
            });
            return;
        }
        // STEP 12: Validate branch status
        if (
            isActive !== undefined &&
            typeof isActive !== "boolean"
        ) {
            res.status(400).json({
                success: false,
                message: "Branch status must be true or false"
            });
            return;
        }

        // STEP 13: Convert branch code into uppercase
        const finalBranchCode = branchCode.trim().toUpperCase();
        // STEP 14: Check duplicate branch code
        const existingBranch = await Branch.findOne({
            branchCode: finalBranchCode
        });

        if (existingBranch) {
            res.status(409).json({
                success: false,
                message: "Branch code already exists"
            });

            return;
        }


        // STEP 15: Create new branch

        const branch = await Branch.create({
            branchName: branchName,
            branchCode: finalBranchCode,
            address: address,
            city: city,
            district: district,
            state: state,
            pinCode: pinCode,
            phone: phone,
            email: email,
            openingDate: branchOpeningDate,
            isActive: isActive

        });
        // STEP 16: Return success response
        res.status(201).json({
            success: true,
            message: "Branch created successfully",
            data: branch
        });


    } catch (error) 
    {
        res.status(500).json({
            success: false,
            message: "Unable to create branch"
        });

    }

}
export async function getBranch(req: Request, res: Response) {

    try {

        // STEP 1: Fetch all branches from database

        const branches = await Branch.find();


        // STEP 2: Check if branches are available

        if (branches.length === 0) {

            res.status(200).json({
                success: true,
                message: "No branches found",
                data: []
            });

            return;
        }


        // STEP 3: Return all branches

        res.status(200).json({
            success: true,
            message: "Branches fetched successfully",
            total: branches.length,
            data: branches
        });


    } catch (error) {

        res.status(500).json({
            success: false,
            message: "Unable to fetch branches"
        });

    }

}
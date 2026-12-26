import type { Request, Response } from "express";
import mongoose from "mongoose";
import Customer from "../models/customercreate.js";
import User from "../models/userModel.js";
import Branch from "../models/Branch.js"

export async function createCustomer(req: Request, res: Response) {

    try {
        // STEP 1: Get request body
        const body = req.body ?? {};
        const customerCode = body.customerCode;
        const customerName = body.customerName;
        const fatherName = body.fatherName;
        const motherName = body.motherName;
        const spouseName = body.spouseName;
        const dateOfBirth = body.dateOfBirth;
        const gender = body.gender;
        const maritalStatus = body.maritalStatus;
        const mobileNumber = body.mobileNumber;
        const alternateMobileNumber = body.alternateMobileNumber;
        const email = body.email;
        const address = body.address;
        const city = body.city;
        const district = body.district;
        const state = body.state;
        const pinCode = body.pinCode;
        const occupation = body.occupation;
        const monthlyIncome = body.monthlyIncome;
        const branchId = body.branchId;
        const createdBy = body.createdBy;
        const isActive = body.isActive;

        // STEP 2: Validate customer code
        if (typeof customerCode !== "string" || !customerCode.trim()) {
            res.status(400).json({
                success: false,
                message: "Customer code is required"
            });
            return;
        }
        // STEP 3: Validate customer name
        if (typeof customerName !== "string" || !customerName.trim()) 
            {
            res.status(400).json({
                success: false,
                message: "Customer name is required"
            });
            return;

        }
        // STEP 4: Validate date of birth
        if (typeof dateOfBirth !== "string" || !dateOfBirth.trim()) {
            res.status(400).json({
                success: false,
                message: "Date of birth is required"
            });
            return;
        }
        if (Number.isNaN(new Date(dateOfBirth).getTime())) {
            res.status(400).json({
                success: false,
                message: "Invalid date of birth"
            });
            return;
        }
        // STEP 5: Validate gender
        if (!["Male", "Female", "Other"].includes(gender)) {
            res.status(400).json({
                success: false,
                message: "Invalid gender"
            });
            return;
        }
        // STEP 6: Validate marital status
        if (
            maritalStatus !== undefined &&
            !["Single", "Married", "Divorced", "Widowed"].includes(maritalStatus)
        ) {
            res.status(400).json({
                success: false,
                message: "Invalid marital status"
            });
            return;
        }

        // STEP 7: Validate mobile number
        if (typeof mobileNumber !== "string" || !mobileNumber.trim()) {
            res.status(400).json({
                success: false,
                message: "Mobile number is required"
            });
            return;
        }
        // STEP 8: Validate city
        if (typeof city !== "string" || !city.trim()) {
            res.status(400).json({
                success: false,
                message: "City is required"
            });
            return;
        }
        // STEP 9: Validate district
        if (typeof district !== "string" || !district.trim()) {
            res.status(400).json({
                success: false,
                message: "District is required"
            });
            return;
        }
        // STEP 10: Validate state
        if (typeof state !== "string" || !state.trim()) {
            res.status(400).json({
                success: false,
                message: "State is required"
            });
            return;

        }
        // STEP 11: Validate pin code
        if (typeof pinCode !== "string" || !pinCode.trim()) {
            res.status(400).json({
                success: false,
                message: "Pin code is required"
            });
            return;
        }
        // STEP 12: Validate monthly income
        if (monthlyIncome !== undefined) {
            if (
                typeof monthlyIncome !== "number" ||
                !Number.isFinite(monthlyIncome) ||
                monthlyIncome < 0
            ) {
                res.status(400).json({
                    success: false,
                    message: "Invalid monthly income"
                });
                return;

            }

        }
        // STEP 13: Validate branch ID
        if (typeof branchId !== "string" || !branchId.trim()) {
            res.status(400).json({
                success: false,
                message: "Branch ID is required"
            });
            return;
        }
        if (!mongoose.isObjectIdOrHexString(branchId)) {
            res.status(400).json({
                success: false,
                message: "Invalid branch ID"
            });
            return;

        }
        // STEP 14: Check branch existence
        const branch = await Branch.findById(branchId);
        if (!branch) {
            res.status(404).json({
                success: false,
                message: "Branch not found"
            });
            return;

        }
        // STEP 15: Validate createdBy
        if (typeof createdBy !== "string" || !createdBy.trim()) {
            res.status(400).json({
                success: false,
                message: "User ID is required"
            });
            return;
        }
        if (!mongoose.isObjectIdOrHexString(createdBy)) {

            res.status(400).json({
                success: false,
                message: "Invalid user ID"
            });
            return;
        }


        // STEP 16: Check user existence
        const user = await User.findById(createdBy);
        if (!user) {
            res.status(404).json({
                success: false,
                message: "User not found"
            });
            return;
        }


        // STEP 17: Validate active status

        if (isActive !== undefined && typeof isActive !== "boolean") {
            res.status(400).json({
                success: false,
                message: "Invalid active status"
            });
            return;
        }


        // STEP 18: Check duplicate customer
        const existingCustomer = await Customer.findOne({
            customerCode: customerCode.trim().toUpperCase()
        });
        if (existingCustomer) {
            res.status(409).json({
                success: false,
                message: "Customer code already exists"
            });
            return;
        }


        // STEP 19: Create customer
        const customer = await Customer.create({

            customerCode: customerCode.trim().toUpperCase(),
            customerName: customerName,
            fatherName: fatherName,
            motherName: motherName,
            spouseName: spouseName,
            dateOfBirth: dateOfBirth,
            gender: gender,
            maritalStatus: maritalStatus,
            mobileNumber: mobileNumber,
            alternateMobileNumber: alternateMobileNumber,
            email: email,
            address: address,
            city: city,
            district: district,
            state: state,
            pinCode: pinCode,
            occupation: occupation,
            monthlyIncome: monthlyIncome,
            branchId: branchId,
            createdBy: createdBy,
            isActive: isActive

        });


        // STEP 20: Send success response
        res.status(201).json({
            success: true,
            message: "Customer created successfully",
            data: customer

        });

    } 
    catch (error) {
        if (
            error instanceof mongoose.mongo.MongoServerError &&
            error.code === 11000
        ) {
            res.status(409).json({
                success: false,
                message: "Customer code already exists"
            });

            return;

        }
        if (error instanceof mongoose.Error.ValidationError) {
            res.status(400).json({
                success: false,
                message: "Invalid customer details"
            });
            return;

        }
        res.status(500).json({
            success: false,
            message: "Failed to create customer"
        });

    }

}

export async function getCustomer(req: Request, res: Response) 
{
    try {
        // STEP 1: Get all customers

        const customer = await Customer.find()
            .populate("branchId", "branchName branchCode")
            .populate("createdBy", "name")
            .sort({ createdAt: -1 });
        // STEP 2: Check customer records

        if (customer.length === 0) {
            res.status(200).json({
                success: true,
                message: "No customer found",
                data: [],
                total: 0

            });

            return;

        }


        // STEP 3: Send success response

        res.status(200).json({
            success: true,
            message: "Customers fetched successfully",
            data: customer,
            total: customer.length

        });
    } 
    catch (error) {
        res.status(500).json({
            success: false,
            message: "Failed to fetch customers"

        });

    }
}
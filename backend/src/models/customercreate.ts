import mongoose from "mongoose";
const customerSchema = new mongoose.Schema(
    {
        customerCode: {
            type: String,
            required: true,
            unique: true,
            trim: true,
            uppercase: true
        },
        customerName: {
            type: String,
            required: true,
            trim: true
        },
        fatherName: {
            type: String,
            trim: true
        },
        motherName: {
            type: String,
            trim: true
        },
        spouseName: {
            type: String,
            trim: true
        },
        dateOfBirth: {
            type: Date,
            required: true
        },
        gender: {
            type: String,
            enum: ["Male", "Female", "Other"],
            required: true
        },
        maritalStatus: {
            type: String,
            enum: ["Single", "Married", "Divorced", "Widowed"]
        },
        mobileNumber: {
            type: String,
            required: true,
        },
        alternateMobileNumber: {
            type: String
        },
        email: {
            type: String,
        },
        address: {
            type: String,
        },
        city: {
            type: String,
            required: true,
            trim: true
        },
        district: {
            type: String,
            required: true,
            trim: true
        },
        state: {
            type: String,
            required: true,
            trim: true
        },
        pinCode: {
            type: String,
            required: true,
        },
        occupation: {
            type: String,
            trim: true
        },
        monthlyIncome: {
            type: Number,
            min: 0
        },
        branchId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Branch",
            required: true
        },
        createdBy: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        },
        isActive: {
            type: Boolean,
            default: true
        },
        createdAt: {
            type: Date,
            default: Date.now
        },
        updatedAt: {
            type: Date,
            default: Date.now
        }
    },
);
const Customer = mongoose.model("Customer", customerSchema);
export default Customer;
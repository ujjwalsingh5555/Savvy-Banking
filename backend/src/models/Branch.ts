
import mongoose from "mongoose";

const branchSchema = new mongoose.Schema({

    // Branch Name
    branchName: {
        type: String,
        required: true,
        trim: true
    },

    // Unique Branch Code
    branchCode: {
        type: String,
        required: true,
        unique: true,
        trim: true,
        uppercase: true
    },

    // Branch Address
    address: {
        type: String,
        required: true,
        trim: true
    },

    // City
    city: {
        type: String,
        required: true,
        trim: true
    },

    // District
    district: {
        type: String,
        required: true,
        trim: true
    },

    // State
    state: {
        type: String,
        required: true,
        trim: true
    },

    // Pin Code
    pinCode: {
        type: String,
        required: true,
        trim: true,
    },

    // Branch Contact Number
    phone: {
        type: String,
        trim: true
    },

    // Branch Email
    email: {
        type: String,
        trim: true,
        lowercase: true
    },
    // Branch Opening Date
    openingDate: {
        type: Date,
        required: true
    },

    // Branch Status
    isActive: {
        type: Boolean,
        default: true
    },

    // Branch Created Date
    createdAt: {
        type: Date,
        default: Date.now,
        immutable: true
    },

    // Branch Updated Date
    updatedAt: {
        type: Date,
        default: Date.now
    }
});

const Branch = mongoose.model("Branch", branchSchema);

export default Branch;

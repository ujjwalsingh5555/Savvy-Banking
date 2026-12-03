import mongoose from "mongoose";

const permissionSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
            trim: true,
            maxlength: 80
        },

        code: {
            type: String,
            required: true,
            unique: true,
            trim: true,
            lowercase: true,
            maxlength: 100
        },

        module: {
            type: String,
            required: true,
            trim: true,
            lowercase: true
        },

        description: {
            type: String,
            trim: true,
            default: "",
            maxlength: 500
        },

        isActive: {
            type: Boolean,
            default: true
        },

        createdAt: {
            type: Date,
            default: Date.now,
            immutable: true
        },

        updatedAt: {
            type: Date,
            default: Date.now
        }
    },
    
);

const Permission = mongoose.model("Permission", permissionSchema);

export default Permission;
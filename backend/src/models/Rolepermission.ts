import mongoose from "mongoose";
const rolePermissionSchema = new mongoose.Schema(
    {
        roleId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Role",
            required: true
        },

        permissionId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Permission",
            required: true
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
    {
        versionKey: false
    }
);
const RolePermission = mongoose.model("RolePermission",rolePermissionSchema);
export default RolePermission;
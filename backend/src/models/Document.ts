import mongoose from "mongoose";

const documentSchema = new mongoose.Schema(
    {
        documentName: {
            type: String,
            required: true,
            trim: true,
        },
        isRequired: {
            type: Boolean,
            default: true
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
    {
        versionKey: false
    }
);

const Document = mongoose.model("Document", documentSchema);
export default Document;
import mongoose, { Schema } from "mongoose";

const branchAssignmentSchema = new Schema({

    branchId: {
        type: Schema.Types.ObjectId,
        ref: "Branch",
        required: true
    },

    employeeId: {
        type: Schema.Types.ObjectId,
        ref: "User",
        required: true
    }

});

const BranchAssignment = mongoose.model("BranchAssignment",branchAssignmentSchema);
export default BranchAssignment;
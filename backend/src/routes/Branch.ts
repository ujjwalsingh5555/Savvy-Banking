import express from "express";
import {createBranch,getBranch} from "../controllers/Branch.js";
import {createBranchAssignment,getBranchAssignmentReport} from "../controllers/branchemployeemap.js";
import { verifyToken } from "../middleware/Verifytoken.js";

const router = express.Router();
router.use(verifyToken);
router.post("/create-branch", createBranch);
router.post("/branch-asign-to-employee", createBranchAssignment);
router.get("/branch-assign-empreport",getBranchAssignmentReport);
router.get("/List-branch", getBranch);
export default router;
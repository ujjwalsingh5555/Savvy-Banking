import express from "express";
import {createBranch,getBranch} from "../controllers/Branch.js";
import {createBranchAssignment} from "../controllers/branchemployeemap.js";

const router = express.Router();
router.post("/create-branch", createBranch);
router.post("/branch-asign-to-employee", createBranchAssignment);
router.get("/get-branch", getBranch);

export default router;
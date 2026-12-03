import express from "express";
import {createBranch} from "../controllers/Branch.js";

const router = express.Router();
router.post("/create-branch", createBranch);
export default router;
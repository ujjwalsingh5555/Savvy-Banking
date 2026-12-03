import express from "express";
import {createPermission,getAllPermissions } from "../controllers/permission.js";


const router = express.Router();
router.post("/create-permission", createPermission);
router.get("/Get-permission",getAllPermissions)


export default router;
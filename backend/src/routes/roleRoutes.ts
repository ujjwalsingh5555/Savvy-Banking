import express from "express";

import {
  createRole,
  getRoles,
  updateRole,
  deleteRole,
} from "../controllers/RoleController.js";

const router = express.Router();

router.post("/role-create", createRole);
router.get("/get-role", getRoles);
router.patch("/update/:id", updateRole);
router.delete("/del/:id", deleteRole);

export default router;
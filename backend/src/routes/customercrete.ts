import express from "express";
import {createCustomer} from "../controllers/customercreate.js";
import { verifyToken } from "../middleware/Verifytoken.js";

const router = express.Router();
router.use(verifyToken);
router.post("/customer", createCustomer);
export default router;
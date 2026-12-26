import express from "express";
import {createDocument} from "../controllers/document.js";
import { verifyToken } from "../middleware/Verifytoken.js";

const router = express.Router();
router.use(verifyToken);
router.post("/cretedoc",createDocument)
export default router;
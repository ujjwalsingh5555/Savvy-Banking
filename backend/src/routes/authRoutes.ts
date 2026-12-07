import express from "express";
import { register, getRegisteredUsers} from "../controllers/authController.js";
import login from "../controllers/loginRouter.js";

const router = express.Router();
router.post("/register", register);
router.post("/login", login);
router.get("/Get-User", getRegisteredUsers);



export default router;
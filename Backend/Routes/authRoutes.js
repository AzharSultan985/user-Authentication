import express from "express";
import { registerUser} from "../controllers/authController.js";
import { verifyEmail } from "../controllers/verifyEmail.js";
import { loginUser } from "../controllers/login.js";
import { logoutUser } from "../controllers/logout.js";

const router = express.Router();

router.post("/user-register", registerUser);
router.post("/verify-email", verifyEmail);
router.post("/user-login", loginUser);
router.post("/logout", logoutUser);
export default router;

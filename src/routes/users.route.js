import { registerUsers } from "../controllers/users.controller.js";
import { Router } from "express";

const router=Router()

router.route("/register").post(registerUsers)

export default router
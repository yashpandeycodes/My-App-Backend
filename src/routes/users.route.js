import { registerUsers,loginUsers, logoutUsers } from "../controllers/users.controller.js";
import { Router } from "express";
import { upload } from "../middlewares/multer.middlewares.js";
import { authCheck } from "../middlewares/auth.middleware.js";

const router=Router()

router.route("/register").post(upload.fields([
    {
        name:"avatar",
        maxCount:1
    },
    {
        name:"coverImage",
        maxCount:1
    }
]),registerUsers)

router.route("/login").post(loginUsers)

//Protected Routes

router.route("/logout").post(authCheck,logoutUsers)

export default router
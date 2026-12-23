import { registerUsers } from "../controllers/users.controller.js";
import { Router } from "express";
import { upload } from "../middlewares/multer.middlewares.js";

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

export default router
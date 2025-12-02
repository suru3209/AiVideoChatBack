import { Router } from "express"
import { login, signup } from "../controllers/user.controller.js";


const router = Router();

router.route("/login").post(login);
router.route("/signup").post(signup);
router.route("/add_to_video_chat");
router.route("/get_all_chat_history");


export default router;
import express from "express"
import { validateUser } from "../controller/usersC.js"
import { validNamePassword } from "../midlleware/validateUser.js"

const router = express.Router()

router.post("/login", validNamePassword, validateUser)

export default router
import { Router } from "express";
import { AuthController } from "./auth.controller";
import { auth } from "../../middleware/checkAuth";
import { Role } from "../../generated/prisma/enums";

const router = Router();

router.post('/register', AuthController.registerPatient);
router.post('/login', AuthController.loginUser)
router.get('/getMe', auth(Role.ADMIN, Role.SUPER_ADMIN, Role.DOCTOR, Role.PATIENT), AuthController.getMe)


export const AuthRoutes: ReturnType<typeof Router> = router;
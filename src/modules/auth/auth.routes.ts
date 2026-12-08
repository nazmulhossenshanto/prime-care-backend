import { Router } from "express";
import { AuthController } from "./auth.controller";
import { auth } from "../../middleware/checkAuth";
import { Role } from "../../generated/prisma/enums";

const router = Router();

<<<<<<< Updated upstream
router.post('/register', AuthController.registerPatient);
router.post('/login', AuthController.loginUser)
router.get('/me', auth(Role.ADMIN, Role.SUPER_ADMIN, Role.DOCTOR, Role.PATIENT), AuthController.getMe)
router.post('/refrest-token', AuthController.refreshToken)
=======
router.post("/register", AuthController.registerPatient);
router.post("/login", AuthController.loginUser);
router.get(
	"/me",
	auth(Role.ADMIN, Role.SUPER_ADMIN, Role.DOCTOR, Role.PATIENT),
	AuthController.getMe,
);
router.post("/refrest-token", AuthController.refreshToken);
router.post("/google-login", AuthController.googleLogin);
>>>>>>> Stashed changes

export const AuthRoutes: ReturnType<typeof Router> = router;
import { cadastrar, login } from "../controllers/authController.js";
import { validarLogin } from "../middlewares/validarLogin.js";

export function authRoutes(router) {
    router.post("/cadastro", cadastrar);
    router.post("/login", validarLogin, login);
}

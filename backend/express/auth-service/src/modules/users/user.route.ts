import express, { Request } from "express";
import { userController } from "./user.controller";
import passport from "../../config/google.config";
import { validateReqBody } from "../../middlewares/validateRequestBodyMiddleware";
import { loginSchema, registerSchema } from "../../utils/zod.schema";

const authRouter = express.Router();

// http://localhost:4001/api/v1/auth/register

authRouter.post(
  "/register",
  validateReqBody(registerSchema),
  userController.register,
);
authRouter.post("/login", validateReqBody(loginSchema), userController.login);

// google callback
authRouter.get(
  "/login/google",
  passport.authenticate("google", {
    failureRedirect: "/login",
    failureMessage: true,
  }),
  function (req, res) {
    res.redirect("/");
  },
);
authRouter.get(
  "/google/callback",
  passport.authenticate("google", { session: false }),
  userController.googleCallback,
);

// remain
// authRouter.post("/logout");//using post for logout because it changes the state
// authRouter.post("/refresh");
// email verificatoin
// forgot password

export default authRouter;

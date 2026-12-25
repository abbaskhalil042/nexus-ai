import express, { Request, Response } from "express";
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

authRouter.post("/refresh", userController.refresh);
// remain
authRouter.post("/logout", async (req: Request, res: Response) => {
  res.clearCookie("refreshToken", {
    httpOnly: true,
    secure: true,
    sameSite: "none",
    path: "/",
  });
  res.clearCookie("accessToken", {
    httpOnly: true,
    secure: true,
    sameSite: "none",
    path: "/",
  });
  return res.status(200).json({
    status: true,
    message: "Logged out successfully",
  });
}); //using post for logout because it changes the state

// * /users/verify-email?token=	Verify OTP or token

// email verificatoin
authRouter.get("/verify-email", userController.verifyEmail);
//! Also add rate limiting to prevent email abuse.

authRouter.get("/resend-verification", userController.resendEmailVerify);

// forgot password

export default authRouter;

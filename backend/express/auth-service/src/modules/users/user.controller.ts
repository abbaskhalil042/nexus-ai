import { Request, Response } from "express";
import UserServices from "./user.service";
import { throwAppError } from "../../utils/errorHelper";
import { GoogleLoginPayload } from "./user.type";

export const userController = {
  register: async function (req: Request, res: Response) {
    const user = await UserServices.registerService(
      res.locals.validatedReqBody,
    );

    return res.status(201).json({
      status: true,
      message: "user register successfull",
      user: user,
    });
  },
  login: async function (req: Request, res: Response) {
    const user = await UserServices.loginService(res.locals.validatedReqBody, {
      ip_address: req.ip,
      user_agent: req.get("user-agent"),
      device_name: null,
    });

    res.cookie("accessToken", user.accessToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 15 * 60 * 1000,
      path: "/",
    });

    // Refresh token cookie
    res.cookie("refreshToken", user.refreshToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
      path: "/api/v1/auth/refresh",
    });

    res.status(200).json({
      success: true,
      message: "Login successful",
      user: user.safeUser,
    });
  },
  googleCallback: async function (req: Request, res: Response) {
    // Extract user and tokens.
    const { accessToken, refreshToken } = await UserServices.googleLoginService(
      req.user as GoogleLoginPayload,
      {
        ip_address: req.ip,
        user_agent: req.get("user-agent"),
        device_name: null,
      },
    );
    // Set authentication cookies.
    // 3. Set Access Token Cookie
    res.cookie("accessToken", accessToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 15 * 60 * 1000,
      path: "/",
    });

    // 4. Set Refresh Token Cookie
    res.cookie("refreshToken", refreshToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
      path: "/api/v1/auth/refresh",
    });

    res.redirect("http://localhost:3000");
  },
  // rotate refresh token
  refresh: async function (req: Request, res: Response) {
    const {
      accessToken,
      refreshToken,
    }: { accessToken: string; refreshToken: string } =
      await UserServices.refreshService(req.cookies?.refreshToken);

    // set both cookies exactly as in login
    // 3. Set Access Token Cookie
    res.cookie("accessToken", accessToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 15 * 60 * 1000,
      path: "/",
    });

    // 4. Set Refresh Token Cookie
    res.cookie("refreshToken", refreshToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
      path: "/api/v1/auth/refresh",
    });

    return res.status(200).json({ status: true, message: "Token refreshed" });
  },
  // verify emial
  verifyEmail: async function (req: Request, res: Response) {
    const token = req.query.token;

    if (typeof token !== "string" || !token) {
      throwAppError("UNAUTHORIZED");
    }

    await UserServices.verifyEmailService(token as string);

    return res.redirect("http://localhost:3000/login?verified=true");
  },

  resendEmailVerify: async function (req: Request, res: Response) {
    const token = req.query.token;

    if (typeof token !== "string" || !token) {
      throwAppError("UNAUTHORIZED");
    }

    await UserServices.resendService(token as string);
    return res.redirect(
      "http://localhost:3000/login?message=verification-email-sent",
    );
  },
};

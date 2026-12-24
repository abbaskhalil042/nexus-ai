import passport from "passport";
import jwt from "jsonwebtoken";
import GoogleStrategy from "passport-google-oidc";
import { env } from "./env";
import { Profile } from "passport-openidconnect";
import { AppError } from "../errors/app.error";
import { GoogleLoginPayload } from "../modules/users/user.type";

const googleStrategy = new GoogleStrategy(
  {
    clientID: env.GOOGLE_CLIENT_ID,
    clientSecret: env.GOOGLE_CLIENT_SECRET,

    callbackURL: env.GOOGLE_CALLBACK_URL,
    scope: ["profile", "email"],
  },
  async function verify(
    issuer: string,
    profile: Profile,
    _: object,
    idToken: string | object,
    done: (error: Error | null, user?: GoogleLoginPayload | false) => void,
  ) {
    try {
      const email = profile.emails?.[0];

      if (!email?.value) {
        return done(AppError.from("GOOGLE_AUTH_FAILED"));
      }

      const claims = (
        typeof idToken === "string" ? jwt.decode(idToken) : idToken
      ) as { email_verified?: boolean; picture?: string } | null;

      const googleUser: GoogleLoginPayload = {
        issuer,
        googleId: profile.id,
        name: profile.displayName,
        email: email.value.toLowerCase(),
        avatar: claims?.picture ?? null,
        emailVerified: claims?.email_verified === true,
      };

      return done(null, googleUser);
    } catch (error) {
      return done(
        error instanceof Error ? error : AppError.from("GOOGLE_AUTH_FAILED"),
      );
    }
  },
);

passport.use("google", googleStrategy);

export default passport;

import { db } from "../../prisma/db";
import { throwAppError } from "../../utils/errorHelper";
import { hashPassword, verifyPassword } from "../../utils/password";
import {
  generateAccessToken,
  generateRefreshToken,
  hashRefreshToken,
} from "../../utils/tokens.js";
import UserRepository from "./user.repository";
import { GoogleLoginPayload, LoginInput, RegisterInput } from "./user.type";

class UserServices extends UserRepository {
  constructor() {
    super();
  }

  // !register
  static async registerService(payload: RegisterInput) {
    const { email, name, password } = payload;

    const existingUser = await UserRepository.findUnique(email);

    if (existingUser) {
      throwAppError("USER_ALREADY_EXIST");
    }

    const hashedPassword = await hashPassword(password || "");

    const user = await db.transaction(async (tx) => {
      const user = await UserRepository.create(
        {
          email: email,
          name: name,
          hash_password: hashedPassword,
          is_email_verified: false,
        },
        tx,
      );

      return user;
    });

    const { hash_password: hash, ...safeUser } = user;
    return safeUser;
  }
  // ! login user and issues tokens
  static async loginService(payload: LoginInput, sessionMetadata: any) {
    const { email, password } = payload;
    const existingUser = await UserRepository.findUnique(email);

    if (!existingUser) {
      throwAppError("INVALID_CREDENTIAL");
    }

    const user = existingUser!;

    if (!user.hash_password) {
      throwAppError("INVALID_CREDENTIAL");
    }

    const isPasswordMatched = await verifyPassword(
      password,
      user.hash_password!,
    );

    if (!isPasswordMatched) {
      throwAppError("INVALID_CREDENTIAL");
    }
    const sessionPayload = {
      user_id: user.id,
      ip_address: sessionMetadata.ip_address,
      user_agent: sessionMetadata.user_agent,
      device_name: sessionMetadata.device_name,
    };
    const { hash_password: hash, ...safeUser } = user;
    const accessToken = generateAccessToken(user.id);
    const refreshToken = generateRefreshToken();
    const hashedRefreshToken = hashRefreshToken(refreshToken);
    await db.transaction(async (tx) => {
      const session = await UserRepository.createSessionRecords(
        sessionPayload,
        tx,
      );
      await UserRepository.createRefreshTokenRecords(
        {
          hash_refresh_token: hashedRefreshToken,
          session_id: session.id,
          expired_at: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), //7days
        },
        tx,
      );
    });

    return {
      safeUser,
      accessToken,
      refreshToken,
    };
  }

  //! login with google - Start Google authentication , then google callback
  static async googleLoginService(
    payload: GoogleLoginPayload,
    sessionMetadata: any,
  ) {
    const { email, googleId, name, avatar, emailVerified } = payload;

    // 1. Reject unverified email.

    if (!emailVerified) {
      throwAppError("EMAIL_NOT_VERIFIED");
    }
    // 2. Find user by Google ID.
    const userByGoogleId = await UserRepository.findUserByGoogleID(googleId);
    // 3. If found, log in that user.
    if (userByGoogleId) {
      const accessToken = generateAccessToken(userByGoogleId?.id as number);
      const refreshToken = generateRefreshToken();
      const hashedRefreshToken = hashRefreshToken(refreshToken);

      const sessionPayload = {
        user_id: userByGoogleId.id,
        ip_address: sessionMetadata.ip_address,
        user_agent: sessionMetadata.user_agent,
        device_name: sessionMetadata.device_name,
      };

      await db.transaction(async (tx) => {
        const session = await UserRepository.createSessionRecords(
          sessionPayload,
          tx,
        );

        await UserRepository.createRefreshTokenRecords(
          {
            hash_refresh_token: hashedRefreshToken,
            session_id: session.id,
            expired_at: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), //7days
          },
          tx,
        );

        return session;
      });

      return {
        userByGoogleId,
        accessToken,
        refreshToken,
      };
    }

    // 4. If not found, find user by email.   // 5. If email belongs to an existing account,  require explicit account linking.
    const user = await UserRepository.findUnique(email);

    if (user?.email) {
      throwAppError("ACCOUNT_LINK_REQUIRED");
    }
    // 6. Otherwise create a new user + credits.

    const newUser = {
      email: email,
      google_id: googleId,
      is_email_verified: emailVerified,
      profile: avatar,
      name: name,
    };
    const refreshToken = generateRefreshToken();
    const createNewUser = await db.transaction(async (tx) => {
      const createNewUser = await UserRepository.create(newUser, tx);
      const sessionPaylod = {
        user_id: createNewUser.id,
        ip_address: sessionMetadata.ip_address,
        user_agent: sessionMetadata.user_agent,
        device_name: sessionMetadata.device_name,
      };

      const hashedRefreshToken = hashRefreshToken(refreshToken);
      const session = await UserRepository.createSessionRecords(
        sessionPaylod,
        tx,
      );
      await UserRepository.createRefreshTokenRecords(
        {
          hash_refresh_token: hashedRefreshToken,
          session_id: session.id,
          expired_at: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
        },
        tx,
      );

      return createNewUser;
    });

    const accessToken = generateAccessToken(createNewUser?.id as number);

    // 8. Generate AT + RT.

    // 10. Return user + raw tokens.
    return {
      createNewUser,
      accessToken,
      refreshToken,
    };
  }
}

export default UserServices;

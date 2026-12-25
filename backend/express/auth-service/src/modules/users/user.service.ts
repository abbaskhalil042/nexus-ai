import { sendVerificationEmail } from "../../config/mailer";
import { db } from "../../prisma/db";
import { throwAppError } from "../../utils/errorHelper";
import { hashPassword, verifyPassword } from "../../utils/password";
import {
  generateAccessToken,
  generateRefreshToken,
  generateVeficationEmail,
  hashRefreshToken,
  hashVerificationEmail,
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

    const emailToken = generateVeficationEmail();
    const hashEmailToken = hashVerificationEmail(emailToken);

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
      await UserRepository.createVerifyEmailRecord(
        {
          user_id: user.id,
          email: user.email,
          token_hash: hashEmailToken,
          expired_at: new Date(Date.now() + 5 * 60 * 1000),
          is_email_verified: false,
        },
        tx,
      );

      return user;
    });
    await sendVerificationEmail(user?.email as string, emailToken);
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

  // rotating refresh token
  static async refreshService(token: string) {
    try {
      if (!token) {
        throwAppError("UNAUTHORIZED");
      }

      // finding token
      const storedHash = await UserRepository.findRefreshToken(
        hashRefreshToken(token),
      );

      if (!storedHash) throwAppError("UNAUTHORIZED");
      const session = storedHash?.session;

      if (!session || session.revoked_at || storedHash.revoked_at) {
        throwAppError("UNAUTHORIZED");
      }

      // detecting the possible thef
      if (storedHash?.used_at) {
        await UserRepository.revokeSession(session?.id as number);
        throwAppError("UNAUTHORIZED");
      }

      // expired
      if (storedHash?.expired_at!! <= new Date()) {
        throwAppError("TOKEN_EXPIRED");
      }

      // swappping old with new one

      const refreshToken = generateRefreshToken();

      const rotated = await db.transaction(async (tx) => {
        const count = await UserRepository.markRefreshTokenUsed(
          storedHash?.id as number,
          tx,
        );
        if (count === 0) return false;

        await UserRepository.createRefreshTokenRecords(
          {
            hash_refresh_token: hashRefreshToken(refreshToken),
            session_id: session?.id,
            expired_at: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
          },
          tx,
        );

        return true;
      });

      // 7. another request used it first
      if (!rotated) {
        await UserRepository.revokeSession(session?.id as number);
        return throwAppError("UNAUTHORIZED");
      }
      return {
        accessToken: generateAccessToken(session?.user_id as number),
        refreshToken,
      };
    } catch (error) {
      //   logger.error({ error }, "Refresh token rotation failed");
      console.log(error);
      throw error;
    }
  }
  // verify emial
  static async verifyEmailService(token: string) {
    if (!token) {
      throwAppError("UNAUTHORIZED");
    }

    // hash the token and find out the token from the db
    const tokenHash = hashVerificationEmail(token);
    const storedHash = await UserRepository.findVerifiedEmailRecord(tokenHash);
    // The lookup does not reject an already-used verification record. Add a check:

    if (storedHash?.is_email_verified) {
      throwAppError("UNAUTHORIZED");
    }
    // and check if verificatoin has expired or not
    if (!storedHash || storedHash?.expired_at.getTime() <= Date.now()) {
      throwAppError("UNAUTHORIZED");
    }

    // then mark the email verify _ true
    await db.transaction(async (tx) => {
      const result = await UserRepository.markVerifyEmailTrue(tokenHash, tx);
      if (result !== 1) {
        throwAppError("UNAUTHORIZED");
      }
      await UserRepository.markUserEmailVerified(
        storedHash?.user_id as number,
        tx,
      );
    });
  }
  static async resendService(token: string) {
    const oldTokenHash = hashVerificationEmail(token);
    const verificationRecord =
      await UserRepository.findVerifiedEmailRecord(oldTokenHash);
    if (!verificationRecord || verificationRecord.is_email_verified) {
      throwAppError("UNAUTHORIZED");
    }

    const emailToken = generateVeficationEmail();
    const hashEmailToken = hashVerificationEmail(emailToken);
    await db.transaction(async (tx) => {
      await UserRepository.createVerifyEmailRecord(
        {
          user_id: verificationRecord?.user_id,
          email: verificationRecord?.email,
          token_hash: hashEmailToken,
          expired_at: new Date(Date.now() + 5 * 60 * 1000),
          is_email_verified: false,
        },
        tx,
      );
    });

    await sendVerificationEmail(
      verificationRecord?.email as string,
      emailToken,
    );
  }
}

export default UserServices;

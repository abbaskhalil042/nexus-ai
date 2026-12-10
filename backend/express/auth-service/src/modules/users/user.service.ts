import { throwAppError } from "../../utils/errorHelper";
import { hashPassword, verifyPassword } from "../../utils/password";
import {
  generateAccessToken,
  generateRefreshToken,
} from "../../utils/tokens.js";
import UserRepository from "./user.repository";
import { logingUser, registerUser } from "./user.type";

class UserServices extends UserRepository {
  constructor() {
    super();
  }

  // !register
  static async registerService(payload: registerUser) {
    const { email, name, hash_password } = payload;

    const existingUser = await UserRepository.findUnique(email);

    if (!existingUser) {
      throwAppError("USER_ALREADY_EXIST");
    }

    const hashedPassword = await hashPassword(hash_password || "");

    const user = await UserRepository.create({
      email: email,
      name: name,
      hash_password: hashedPassword,
      is_email_verified: false,
      provider: "EMAIL",
    });
    return user;
  }
  // ! login
  static async loginService(payload: logingUser) {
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

    const accessToken = generateAccessToken(user.id);
    const refreshToken = generateRefreshToken(user.id);
    return {
      user,
      accessToken,
      refreshToken,
    };
  }

  /**
   * {
  "access_token": "google_access_token",
  "expires_in": 3599,
  "refresh_token": "google_refresh_token",
  "scope": "openid email profile",
  "token_type": "Bearer",
  "id_token": "google_signed_id_token" // importatnt one


  after verifying the id_token we get this
  {
  "iss": "https://accounts.google.com",
  "aud": "your_google_client_id",
  "sub": "109876543210",
  "email": "user@gmail.com",
  "email_verified": true,
  "name": "Abbas Khalil",
  "picture": "https://example.com/profile.jpg"
}
}
   */

  //! login with google
  static async googleLoginService() {
    /**
     * npx prisma db sign
From the auth-service directory, run:

docker compose up -d postgres
npx prisma db update --dry-run
npx prisma db update
npx prisma db sign
     */
    // 1. Find user using Google ID.

    // 2. If found, authenticate existing user.

    // 3. If not found, check whether email
    // already belongs to another account.

    // 4. Safely link or create the account.

    // 5. Generate YOUR access and refresh tokens.

    // 6. Return user and tokens.
  }
}

export default UserServices;

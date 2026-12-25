// 3. Membership vs subscription vs payment
// These are three separate business concepts.
// Module	Responsibility
// Membership	Which user belongs to which workspace and with what role
// Subscription	Which plan a user or workspace is subscribed to
// Payment	Financial transactions, payment verification and refunds

import { db, type TransactionClient } from "../../prisma/db.js";
import { CreateUserData, UserRecord } from "./user.type.js";

class UserRepository {
  static async create(payload: CreateUserData, tx: TransactionClient) {
    return await tx.orm.public.User.create(payload);
  }

  // find if email is verified or not
  static async findUnique(email: string): Promise<UserRecord | null> {
    return (await db.orm.public.User.where({
      email,
    }).first()) as UserRecord | null;
  }

  static async findUserByGoogleID(
    googleId: string,
  ): Promise<UserRecord | null> {
    return (await db.orm.public.User.where({
      google_id: googleId,
    }).first()) as UserRecord | null;
  }

  static async profile(payload: any) {
    return await db.orm.public.User.include("sessions").all();
  }
  // crate refresh token table
  static async createRefreshTokenRecords(payload: any, tx: TransactionClient) {
    return tx.orm.public.Refresh_token.create(payload);
  }

  static async createSessionRecords(payload: any, tx: TransactionClient) {
    return tx.orm.public.Session.create(payload);
  }
  //
  static async findRefreshToken(tokenHash: string) {
    return db.orm.public.Refresh_token.where({
      hash_refresh_token: tokenHash,
    })
      .include("session")
      .first();
  }

  // revoke the sessoin

  static async markRefreshTokenUsed(id: number, tx: TransactionClient) {
    return tx.orm.public.Refresh_token.where({
      id,
      used_at: null,
    }).updateAndCount({ used_at: new Date() });
  }

  static async revokeSession(sessionId: number) {
    return db.orm.public.Session.where({ id: sessionId }).update({
      revoked_at: new Date(),
    });
  }

  // verify email
  static async createVerifyEmailRecord(paylaod: any, tx: TransactionClient) {
    return tx.orm.public.Verify_email.create(paylaod);
  }
  static async findVerifiedEmailRecord(tokenHash: any) {
    return db.orm.public.Verify_email.where({ token_hash: tokenHash }).first();
  }
  static async markVerifyEmailTrue(hashToken: string, tx: TransactionClient) {
    return tx.orm.public.Verify_email.where({
      token_hash: hashToken,
      is_email_verified: false,
    }).updateAndCount({ is_email_verified: true })
  }
  static async markUserEmailVerified(id: number, tx: TransactionClient) {
    return tx.orm.public.User.where({
      id: id,
      is_email_verified: false,
    }).updateAndCount({ is_email_verified: true });
  }
}

export default UserRepository;

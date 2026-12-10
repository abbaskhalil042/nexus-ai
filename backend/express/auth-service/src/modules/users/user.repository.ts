// 3. Membership vs subscription vs payment
// These are three separate business concepts.
// Module	Responsibility
// Membership	Which user belongs to which workspace and with what role
// Subscription	Which plan a user or workspace is subscribed to
// Payment	Financial transactions, payment verification and refunds

import { db } from "../../prisma/db.js";
import { registerUser, UserRecord } from "./user.type.js";

class UserRepository {
  static async create(payload: registerUser) {
    return await db.orm.public.User.create(payload);
  }

  static async findUnique(email: string): Promise<UserRecord | null> {
    return (await db.orm.public.User.where({
      email,
    }).first()) as UserRecord | null;
  }

  static async profile(payload: any) {
    return await db.orm.public.User.include("sessions").all();
  }
}

export default UserRepository;

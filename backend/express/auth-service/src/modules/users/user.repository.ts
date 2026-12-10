// 3. Membership vs subscription vs payment
// These are three separate business concepts.
// Module	Responsibility
// Membership	Which user belongs to which workspace and with what role
// Subscription	Which plan a user or workspace is subscribed to
// Payment	Financial transactions, payment verification and refunds

import { db } from "../../prisma/db";


// class UserRepository{
//      static async userCreate(payload){
//         await db.orm.public.user
//     }
// }
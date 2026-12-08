// 3. Membership vs subscription vs payment
// These are three separate business concepts.
// Module	Responsibility
// Membership	Which user belongs to which workspace and with what role
// Subscription	Which plan a user or workspace is subscribed to
// Payment	Financial transactions, payment verification and refunds

// For example:
// // Membership
// {
//   userId: "user_123",
//   workspaceId: "workspace_456",
//   role: "ADMIN"
// }


// // Subscription
// {
//   userId: "user_123",
//   plan: "PRO",
//   status: "ACTIVE",
//   expiresAt: "2027-01-03"
// }


// // Payment
// {
//   userId: "user_123",
//   amount: 99900, // Paise
//   currency: "INR",
//   status: "SUCCESS"
// }


// Membership has nothing inherently to do with payment. A free workspace can also have members.
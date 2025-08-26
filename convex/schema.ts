import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  users: defineTable({
    userId: v.string(),
    name: v.string(),
    email: v.string(),
    avatar: v.optional(v.string()),
    isVerified: v.boolean(),
  }).index("by_email", ["email"]),

  chats: defineTable({
    participants: v.array(v.string()),
    lastMessage: v.optional(v.string()),
    lastMessageAt: v.optional(v.number()),
  }).index("by_participant", ["participants"]),

  messages: defineTable({
    chatId: v.id("chats"),
    senderId: v.string(),
    text: v.string(),
    mediaUrl: v.optional(v.string()),
    createdAt: v.number(),
  }).index("by_chat", ["chatId", "createdAt"]),
});

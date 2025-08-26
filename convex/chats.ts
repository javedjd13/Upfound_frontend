import { mutation } from "./_generated/server";
import { v } from "convex/values";

export const createUser = mutation({
  args: {
    userId: v.string(),
    name: v.string(),
    email: v.string(),
    avatar: v.optional(v.string()),
    isVerified: v.boolean(),
  },
  handler: async (ctx, args) => {
    const existing = await ctx.db
      .query("users")
      .withIndex("by_email", (q) => q.eq("email", args.email))
      .unique();

    if (existing) {
      return existing._id;
    }

    return await ctx.db.insert("users", {
      userId: args.userId,
      name: args.name,
      email: args.email,
      avatar: args.avatar,
      isVerified: args.isVerified,
    });
  },
});

export const createChat = mutation({
  args: {
    participantIds: v.array(v.string()),
  },
  handler: async (ctx, args) => {
    const existing = await ctx.db
      .query("chats")
      .filter((q) => q.eq(q.field("participants"), args.participantIds))
      .first();

    if (existing) return existing;
    const chatId = await ctx.db.insert("chats", {
      participants: args.participantIds,
      lastMessage: "",
      lastMessageAt: Date.now(),
    });

    return await ctx.db.get(chatId);
  },
});

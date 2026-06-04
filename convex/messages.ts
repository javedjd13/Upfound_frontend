import { mutation, query } from "./_generated/server";
import { v } from "convex/values";

export const sendMessage = mutation({
  args: {
    chatId: v.id("chats"),
    senderId: v.string(),
    text: v.string(),
    mediaUrl: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const messageId = await ctx.db.insert("messages", {
      chatId: args.chatId,
      senderId: args.senderId,
      text: args.text,
      mediaUrl: args.mediaUrl,
      createdAt: Date.now(),
    });

    await ctx.db.patch(args.chatId, {
      lastMessage: args.text,
      lastMessageAt: Date.now(),
    });

    return await ctx.db.get(messageId);
  },
});

export const getMessages = query({
  args: { chatId: v.id("chats") },
  handler: async (ctx, args) => {
    return await ctx.db
      .query("messages")
      .withIndex("by_chat", (q) => q.eq("chatId", args.chatId))
      .order("asc")
      .collect();
  },
});

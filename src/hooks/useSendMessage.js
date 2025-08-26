import { useMutation } from "convex/react";
import { api } from "../../convex/_generated/api";

export const useSendMessage = () => {
  const sendMessageMutation = useMutation(api.messages.sendMessage);

  const sendMessage = async ({ chatId, senderId, text, mediaUrl }) => {
    try {
      return await sendMessageMutation({ chatId, senderId, text, mediaUrl });
    } catch (error) {
      console.error("Failed to send message:", error);
      throw error;
    }
  };

  return { sendMessage };
};

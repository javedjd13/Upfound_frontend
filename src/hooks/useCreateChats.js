import { useMutation } from "convex/react";
import { api } from "../../convex/_generated/api";

export const useCreateChat = () => {
  const createChat = useMutation(api.chats.createChat);
  const handleCreateChat = async (participants) => {
    try {
      const chatId = await createChat({ participants });
      return chatId;
    } catch (error) {
      console.error("Failed to create chat:", error);
      throw error;
    }
  };
  return { createChat: handleCreateChat };
};

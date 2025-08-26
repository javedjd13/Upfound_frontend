import { useQuery } from "convex/react";
import { api } from "../../convex/_generated/api";

export const useMessages = (chatId) => {
  const messages = useQuery(
    api.messages.getMessages,
    chatId ? { chatId } : "skip"
  );
  return { messages };
};

import { useCreateChat } from ".../hooks/useCreateChat";

const { createChat } = useCreateChat();

const handleNewChat = async () => {
    const chatId = await createChat(["user_1_id", "user_2_id"]);
    console.log("Chat created:", chatId);
};
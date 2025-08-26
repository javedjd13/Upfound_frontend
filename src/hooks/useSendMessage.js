import { useSendMessage } from ".../hooks/useSendMessage";

const { sendMessage } = useSendMessage();

const handleSend = async () => {
    await sendMessage({
        chatId: "chat_id_here",
        senderId: "user_id_here",
        text: "Hello world! 🚀",
        mediaUrl: null, // optional
    });
};
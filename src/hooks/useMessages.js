import { useMessages } from ".../hooks/useMessages";

const { messages } = useMessages("chat_id_here");

return (
    <div>
        {messages?.map((msg) => (
            <p key={msg._id}>
                <b>{msg.senderId}:</b> {msg.text}
            </p>
        ))}
    </div>
);
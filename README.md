# 📘 Chat API & Hooks Documentation

# This document explains how to create chats, send messages, and read messages using the Convex API + React hooks.

1. Create a Chat
   File: hooks/useCreateChat.js

````
import { useCreateChat } from ".../hooks/useCreateChat";

const { createChat } = useCreateChat();

const handleNewChat = async () => {
  const chatId = await createChat(["user_1_id", "user_2_id"]);
  console.log("Chat created:", chatId);
}; ```
````

2. Send Message

File: hooks/useSendMessage.js

```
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
```

3. Get Messages

File: hooks/useMessages.js

```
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
```

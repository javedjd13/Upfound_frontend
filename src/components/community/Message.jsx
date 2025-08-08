import { user1, user2 } from "./data";

const Message = ({ sender, text }) => {
  const isMe = sender === "me";

  return (
    <div
      className={`flex items-start gap-3 max-w-[70%] ${isMe ? "ml-auto" : ""}`}
    >
      {!isMe && (
        <img
          src={user1.avatar}
          alt={user1.name}
          className="md:w-8 md:h-8 h-5 w-5 rounded-full object-cover mt-1"
        />
      )}
      <div
        className={`md:text-sm text-[.625rem] rounded-lg font-normal leading-snug ${
          isMe
            ? "bg-[#f15a24]  text-white md:py-3 py-1.5 md:px-6 px-3 rounded-br-none font-urbanist"
            : "bg-gray-200 text-gray-800 py-2 md:px-4 px-2 rounded-bl-none font-urbanist"
        }`}
      >
        {text}
      </div>
      {isMe && (
        <img
          src={user2.avatar}
          alt={user2.name}
          className="md:w-8 md:h-8 h-5 w-5 rounded-full object-cover mt-1"
        />
      )}
    </div>
  );
};

export default Message;

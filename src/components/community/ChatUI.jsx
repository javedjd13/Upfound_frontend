import React, { useEffect, useRef, useState } from "react";
import Message from "./Message";
import ContactItem from "./ContactItem";
import { contacts, messagesList, user1 } from "./data";
import sendIcon from "../../assets/Vector.svg";
import verifyBadge from "../../assets/verify badge.svg";
import searchIcon from "../../assets/search.svg";
const ChatUi = () => {
  const [messages, setMessages] = useState(messagesList);
  const [input, setInput] = useState("");
  const messagesEndRef = useRef(null);

  const handleSend = (e) => {
    e.preventDefault();
    if (!input.trim()) return;
    setMessages((prev) => [
      ...prev,
      { id: Date.now(), sender: "me", text: input.trim() },
    ]);
    setInput("");
  };

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  return (
    <div className="bg-[#f7f7f7] min-h-screen flex justify-center items-start py-4 sm:py-6 font-urbanist max-xs:mt-12.5">
      <div className="flex flex-col lg:flex-row max-w-6xl w-full gap-4 lg:gap-6">
        {/* Left Chat Box */}
        <div className="bg-white border border-[#949494] shadow-[0px_4px_20px_0px_#0000001A] rounded-xl p-4 sm:p-6 flex flex-col w-full lg:w-[737px] h-[31rem] max-lg:mt-11 max-sm:mt-0">
          {/* Header */}
          <div className="flex items-center gap-4 mb-6">
            <img
              src={user1.avatar}
              alt={user1.name}
              className="md:w-16.5 md:h-16.5 h-8.5 w-8.5 rounded-full object-cover"
            />
            <div>
              <div
                className="flex items-center 
  gap-2 font-urbanist font-bold md:text-lg text-[.625rem] text-[#222]"
              >
                {user1.name}
                <img
                  src={verifyBadge}
                  className="fas fa-check-circle  h-4 w-4 max-sm:h-2 max-sm:w-2 text-[#2f80ed]"
                />
              </div>
              <div
                className="md:text-sm text-[.5rem] text-gray-400  font-urbanist
 "
              >
                Online · Last message 1 minute ago
              </div>
            </div>
          </div>

          <hr className="border-gray-300 mb-6" />

          {/* Messages */}
          <div className="flex flex-col gap-6 flex-grow overflow-y-auto max-h-[480px]">
            {messages.map((msg) => (
              <Message key={msg.id} sender={msg.sender} text={msg.text} />
            ))}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <form
            onSubmit={handleSend}
            className="mt-6 flex items-center border border-gray-300 rounded-full px-4 py-2"
          >
            <input
              type="text"
              placeholder="Type your message"
              className="flex-grow font-urbanist text-sm text-gray-500 placeholder-gray-400 bg-transparent outline-none"
              value={input}
              onChange={(e) => setInput(e.target.value)}
            />
            <button
              type="submit"
              className="ml-3  font-urbanist
 bg-[#f15a24] text-white rounded-full md:w-8 md:h-8 flex h-6 w-6 items-center justify-center"
            >
              <img src={sendIcon} className=" text-sm" />
            </button>
          </form>
        </div>

        <div className="w-full lg:w-[320px] h-[100vh] bg-[#FFFFFF] rounded-xl p-4 flex flex-col gap-4 mt-4 lg:mt-0 shadow-md">
          {/* Title */}
          <div className=" flex justify-between">
           <div className="text-[1rem] text-[#6E6969] font-semibold font-urbanist md:mr-4">

            Messages
           </div>
                 {/* Search Box */}
          <div className="relative">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 font-urbanist">
              <img
                src={searchIcon}
                className="fas fa-search text-sm font-urbanist"
              />
            </span>
            <input
              type="text"
              placeholder="Search messages..."
              className="w-full pl-10 pr-4 py-2 text-sm border-[.0037rem] border-[#949392] font-urbanist rounded-[.5763rem] bg-[#F6F6F6] text-[#9C9C9C] placeholder-[#9C9C9C] outline-none"
              
            />
          </div>
          </div>
     


          {/* Contact List */}
          <div className="overflow-y-auto pr-1 flex-1">
            {contacts.map((contact) => (
              <ContactItem key={contact.id} contact={contact} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChatUi;

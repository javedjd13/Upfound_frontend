const ContactItem = ({ contact }) => {
  return (
    <div className="flex items-center gap-3 border-b bg-[#FFFFFF] border-gray-300 py-3 last:border-0">
      <img
        src={contact.avatar}
        alt={contact.name}
        className="w-14 h-14 rounded-full object-cover"
      />
      <div className="flex-grow ">
        <div className="flex justify-between items-center text-sm">
          <span className="font-semibold text-lg font-urbanist text-[#6E6969] ">{contact.name}</span>
          <span className="text-[1rem] font-urbanist text-[#6E6969]">{contact.date}</span>
        </div>
        <div className="text-xs text-[#6E6969] flex justify-between items-center mt-1">
          <span className="truncate w-[180px] font-urbanist text-[#6E6969] font-semibold text-[1rem]">{contact.message}</span>
          {contact.unread > 0 && (
            <span
              className="bg-[#f15a24] font-urbanist
 text-white text-[10px] w-5 h-5 rounded-full flex items-center justify-center"
            >
              {contact.unread}
            </span>
          )}
        </div>
      </div>
    </div>
  );
};

export default ContactItem;

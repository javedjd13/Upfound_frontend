import React from "react";

const eventsData = [
  {
    title: "Digital Health Digest",
    time: "22hr ago",
    readers: 1800,
  },
  {
    title: "Health tech Innovations",
    time: "1d ago",
    readers: 500,
  },
  {
    title: "Healthcare Horizons",
    time: "2d ago",
    readers: 4000,
  },
];

const WeeklyUpdates = () => {
  return (
    <div
      className="rounded-[20px] p-6 w-[302px] shadow-md"
      style={{
        background:
          "linear-gradient(180deg, #F25A29 0%, rgba(242, 90, 41, 0.64) 100%)",
      }}
    >
      <h3 className="text-white text-[24px] font-semibold font-urbanist mb-4">
        Weekly Updates
      </h3>

      {eventsData.map((event, index) => (
        <div key={index} className="mb-4 text-white font-urbanist">
          {index === 0 && (
            <div className="text-[16px] font-semibold mb-1">Top stories</div>
          )}
          <div className="text-[16px] font-semibold">{event.title}</div>
          <div className="text-[14px] opacity-80">
            {event.time}, {event.readers} readers
          </div>
        </div>
      ))}

      <div className="text-white text-[16px] font-medium flex items-center gap-1 cursor-pointer">
        Show more <span className="text-xl">⌄</span>
      </div>
    </div>
  );
};

export default WeeklyUpdates;

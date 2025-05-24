import React from "react";
import { BsThreeDotsVertical } from "react-icons/bs";

const SinglePost = ({ data }) => {

  return (
    <div className="flex flex-col gap-y-4 border-[0.5px] border-lightgray-icon rounded-[20px] py-3 px-4">
      {/* ------ upper post details ---- */}

      <div className="flex flex-col gap-y-3">
        {/* ----- profile photo and name and menu------ */}

        <div className="flex justify-between items-center">
          {/* ---- profile pic side ---- */}

          <div className="flex gap-x-2">
            <div className="w-[46px] h-[46px] rouded-full">
              <img src={data.user} alt={data.name} className="w-full h-full object-cover" />
            </div>

            <div className="flex flex-col text-lightgray-text ">

                <span className="text-base font-bold">{data.name}</span>
                <span className="text-[12px] font-normal">{data.designation}</span>

            </div>
          </div>

          {/* ----- menu icon ----- */}

          <span onClick={() => console.log("menu opens")}>
            <BsThreeDotsVertical />
          </span>
        </div>

        {/* ----- description side --- */}
        <p className="text-[12px] font-normal leading-[20px] text-lightgray-text">
            {data.desc}
        </p>

        {/* ------ post img ----- */}
        <div className="rounde-[6px] h-[150px] ">

            <img src={data.post_img} alt={data.title} className="w-full h-full object-cover"/>

        </div>
      </div>

      {/* ------ likes , comments and share ----- */}

      <div className="">

        {/* Here I have to add community like comment share  */}

      </div>
    </div>
  );
};

export default SinglePost;

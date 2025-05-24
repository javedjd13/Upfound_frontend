import React from 'react'

const CreatePost = () => {
  return (
    <div
      className="flex flex-col gap-y-6 create-post-bg rounded-[20px] py-4 px-4 relative z-100 h-[150px]
    "
    >
      {/* ----- overlay -------- */}

      <div className="absolute top-0 right-0 left-0 bottom-0 z-[110] flex flex-col gap-y-6 bg-black-200/40  rounded-[20px] py-4 px-6">
        <h1 className="font-bold text-4xl text-white-100">Hey There!</h1>

        {/* ----- input of create post ------ */}

        <div
          onClick={() =>
            console.log(
              "Here we have to open other component for creating a post"
            )
          }
          className="px-10"
        >
          <input
            type="text"
            placeholder="Create a Post"
            className="bg-white border border-lightgray-icon w-full text-black-300 py-2 px-4 text-base rounded-[8px] outline-none"
          />
        </div>
      </div>
    </div>
  );
}

export default CreatePost
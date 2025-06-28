import React, { useState } from "react";
import { useNavigate } from "react-router";

const TeamDetailsForm = () => {
  const navigate = useNavigate();
  const [members, setMembers] = useState([
    { name: "", email: "", role: "" },
    { name: "", email: "", role: "" },
  ]);

  const handleChange = (index, field, value) => {
    const updated = [...members];
    updated[index][field] = value;
    setMembers(updated);
  };

  const addMember = () => {
    setMembers([...members, { name: "", email: "", role: "" }]);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Team Members:", members);
    navigate("/job-post-form");
    // Proceed to next step or save to API
  };

  return (
    <div className="w-full flex items-center justify-center bg-gray-50">
      <form
        onSubmit={handleSubmit}
        className=" w-full bg-white-100 shadow-[-4px_4px_30px_2px_#0000000F] rounded-xl p-6 md:p-8 space-y-4"
      >
        <h2 className="text-[24px] font-semibold leading-[100%] tracking-[0.02em] text-lightgray-text font-sf">
          Invite Your Team Members
        </h2>

        <div className="space-y-4 border border-lightgray-200 rounded-md p-6 text-lightgray-text">
          {members.map((member, index) => (
            <div
              key={index}
              className="grid grid-cols-1 md:grid-cols-3 gap-4 items-center"
            >
              <div>
                <label className="block mb-1 text-[14px] font-semibold leading-[100%] tracking-[0.02em]  font-sf">
                  Name
                </label>

                <input
                  type="text"
                  value={member.name}
                  onChange={(e) => handleChange(index, "name", e.target.value)}
                  className="input-style"
                  placeholder=""
                />
              </div>
              <div>
                <label className="block text-[14px] font-semibold leading-[100%] tracking-[0.02em]  mb-1">
                  E-Mail Address
                </label>
                <input
                  type="email"
                  value={member.email}
                  onChange={(e) => handleChange(index, "email", e.target.value)}
                  className="input-style"
                  placeholder=""
                />
              </div>
              <div>
                <label className="block text-[14px] font-semibold leading-[100%] tracking-[0.02em]  mb-1">
                  Role
                </label>
                <input
                  type="text"
                  value={member.role}
                  onChange={(e) => handleChange(index, "role", e.target.value)}
                  className="input-style"
                  placeholder=""
                />
              </div>
            </div>
          ))}

          <button
            type="button"
            onClick={addMember}
            className="text-[12px] font-medium leading-[12px] tracking-[0] text-black-100 hover:underline "
          >
            + add more
          </button>
        </div>

        <div className="flex justify-end gap-6 pt-4">
          <button
            type="button"
            className="cta-btn px-4 py-2 text-[16px] leading-[24px] tracking-[-0.01em] font-bold "
          >
            Skip
          </button>

          <button
            type="submit"
            className="cta-btn px-4 py-2 text-[16px] leading-[24px] tracking-[-0.01em] font-bold "
          >
            Save & Proceed to Hire
          </button>
        </div>
      </form>
    </div>
  );
};

export default TeamDetailsForm;

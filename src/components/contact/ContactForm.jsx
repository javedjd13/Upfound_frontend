import React from "react";
import { useState } from "react";
// import emailjs from "@emailjs/browser";
// import Loader from "../Loader";

const ContactForm = () => {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email_id: "",
    phone_Num: "",
    message: "",
  });

  const [sendStatus, setSendStatus] = useState("process");
  const [loading, setLoading] = useState(false);

  const service_id = "service_1zdk3vd";
  const template_id = "template_ly9ix6r";
  const public_key = "2fmcC43AkwwOj8FQn";

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // const handleSubmit = (e) => {
  //   setLoading(true);
  //   e.preventDefault();

  //   emailjs
  //     .send(service_id, template_id, formData, public_key)
  //     .then(() => {
  //       setSendStatus("Submit");
  //       setLoading(false);

  //       setFormData({
  //         firstName: "",
  //         lastName: "",
  //         email_id: "",
  //         phone_Num: "",
  //         message: "",
  //       });
  //     })
  //     .catch((err) => {
  //       console.log("error: ", err);
  //       setLoading(false);
  //       setFormData({
  //         firstName: "",
  //         lastName: "",
  //         email_id: "",
  //         phone_Num: "",
  //         message: "",
  //       });
  //     });
  // };

  return (
    <div className="w-[480px] mx-auto p-6 rounded-3xl bg-white gray-shadow-card">
      <h2 className="text-[40px] font-semibold">Get In Touch</h2>
      <p className="text-lightgray-text2 text-xl font-medium mb-4">
        You can reach us anytime
      </p>

      <form
        //  onSubmit={handleSubmit}
        className="space-y-4 text-lightgray-text2">
        <div className="flex space-x-2">
          <input
            type="text"
            name="firstName"
            placeholder="First Name"
            className="w-1/2 rounded-full px-4 py-2 border border-lightgray-icon"
            onChange={handleChange}
          />
          <input
            type="text"
            name="lastName"
            placeholder="Last Name"
            className="w-1/2 rounded-full px-4 py-2 border border-lightgray-icon"
            onChange={handleChange}
          />
        </div>

        <input
          type="email"
          name="email_id"
          placeholder="Your email"
          className="w-full rounded-full px-4 py-2 border border-lightgray-icon"
          onChange={handleChange}
        />

        <div className="flex rounded-full overflow-hidden border border-lightgray-icon">
          <select className="pl-4 pr-2 bg-white border-r  border-lightgray-icon ">
            <option value="+91">+91</option>
            {/* You can add more country codes here */}
          </select>
          <input
            type="tel"
            name="phone_Num"
            placeholder="Phone number"
            className="flex-1 px-4 py-2 outline-none"
            onChange={handleChange}
          />
        </div>

        <div className="relative ">
          <textarea
            name="message"
            placeholder="How can we help?"
            maxLength={120}
            rows={4}
            className="w-full  rounded-lg p-3 border border-lightgray-icon"
            onChange={handleChange}
          />
          <div className="text-right text-sm  absolute bottom-2 right-4">
            {formData.message.length}/120
          </div>
        </div>

        <button
          type="submit"
          className="w-full bg-gradient-orange-100 flex items-center justify-center text-white py-2 rounded-full text-lg font-medium hover:scale-105 transition-all duration-300">
          {loading ? (
            <span className="loader"> </span>
          ) : sendStatus === "process" ? (
            "Submit"
          ) : (
            "Your Message Sent Successfully"
          )}

          {/* <span className="loader"> */}

          {/* </span> */}
        </button>

        <p className="text-sm text-gray-400 text-center mt-2 w-[70%] mx-auto">
          By contacting us, you agree to our{" "}
          <a className="text-black font-semibold cursor-pointer">
            Terms of service
          </a>{" "}
          and{" "}
          <a className="text-black font-semibold cursor-pointer">
            Privacy Policy
          </a>
        </p>
      </form>
    </div>
  );
};

export default ContactForm;

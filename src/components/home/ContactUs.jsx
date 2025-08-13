import ContactForm from "../contact/ContactForm";
// import emailjs from "@emailjs/browser";

const ContactUs = () => {
  return (
    <div className=" w-full h-full py-20 overflow-x-hidden ">
      {/* ----- container ---- */}

      <div className="xmd:w-[88%] w-[92%] mx-auto  flex justify-between gap-x-8">
        {/* ----- left side ---- */}

        <div className="w-[55%] flex flex-col  gap-y-12">
          {/* ---- top part --- */}
          <div className="flex flex-col gap-y-2">
            <h1 className="text-[64px] font-bold">
              Contact <span className="text-gradient-orange-100">Us</span>
            </h1>

            <p className="text-xl font-normal text-lightgray-icon w-[64%]">
              Email, call or complete the form to learn how Upfound can solve
              your messaging problem.
            </p>

            <div className="flex flex-col gap-y-3 text-lightgray-icon text-xl font-normal pt-2">
              <a href="mailto:info@upfound.in">info@upfound.in</a>

              <a href="tel:+91 9876543210">+91 9876543210</a>

              <a
                href="/contact-us"
                className="text-base text-black-100 underline font-medium">
                Customer Support
              </a>
            </div>
          </div>

          {/* ---- bottom part ---- */}

          <div className="flex justify-between gap-x-6 text-sm text-lightgray-icon font-normal ">
            {/* ----- first col ---- */}

            <div className="flex flex-col gap-y-1 ">
              <h2 className="text-xl text-black-100 font-medium">
                Customer Support
              </h2>
              <p>
                Our support team is available around the clock to address any
                concerns or queries you may have.
              </p>
            </div>

            {/* ----- second col ---- */}

            <div className="flex flex-col gap-y-1 ">
              <h2 className="text-xl text-black-100 font-medium">
                Feedback and Suggestions
              </h2>
              <p>
                We value your feedback and are continuously working to improve
                Upfound. Your input is crucial in shaping the future of Upfound.
              </p>
            </div>

            {/* ----- third col ---- */}

            <div className="flex flex-col gap-y-1 ">
              <h2 className="text-xl text-black-100 font-medium">
                Media Inquiries
              </h2>
              <p>
                For media-related questions or press inquiries, please contact
                us at media@Upfound.com.
              </p>
            </div>
          </div>
        </div>

        {/* ----- right side ---- */}

        <div className="w-[40%] ">
          <ContactForm />
        </div>
      </div>
    </div>
  );
};

export default ContactUs;

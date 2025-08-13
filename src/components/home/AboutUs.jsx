import React from "react";

const AboutUs = () => {
  return (
    <div className="bg-white-100 text-black-100 py-10 md:py-16 xmd:py-18 relative ">
      {/* ------- container ------ */}

      <div className="xmd:w-[88%] w-[92%] mx-auto  flex flex-col gap-y-4 sm:gap-y-5 xmd:gap-y-6 relative z-[200]">
        <h2 className="text-xl xs:text-2xl sm:text-[28px] md:text-[32px] font-semibold">
          About Us
        </h2>

        <div className="flex flex-col gap-y-4">
          <h1 className="text-2xl xs:text-3xl md:text-5xl xmd:text-[64px] font-bold">
            What is{" "}
            <span className="bg-gradient-to-r from-gradient-orange-100 to-gradient-orange-200  bg-clip-text text-transparent">
              Upfound?
            </span>
          </h1>

          <div className="text-lightgray-text2 text-sm xs:text-base sm:text-lg md:text-2xl xl:text-3xl leading-[140%] md:leading-[32px] flex flex-col gap-y-5 text-justify">
            <p>
              Upfound is India’s first AI-powered platform built exclusively for
              the startup ecosystem — where hiring meets networking, and talent
              meets purpose.
            </p>
            <p>
              We’re not just another job board. We’re building a community where
              everyone gets a chance — to connect with founders, experienced
              professionals, mentors, and peers — and grow together through
              their unique startup journeys.
            </p>
            <p>
              Whether you're a solo founder looking for your first hire, a
              student from a Tier 2 city dreaming of joining a mission-driven
              startup, or a professional ready to switch from corporate to
              startup life — Upfound is for you.
            </p>

            <div className="flex flex-col gap-y-2">
              <h2 className="font-bold">What We Do:</h2>

              <ul className="list-none flex flex-col gap-y-2">
                <li>
                  Help startups hire faster and smarter with AI-powered talent
                  matching
                </li>

                <li>
                  Empower job seekers with profile scores and personalized
                  opportunities
                </li>

                <li>
                  Build real-time communities around learning, mentorship, and
                  shared missions
                </li>

                <li>
                  Offer anonymous & verified interaction modes — so everyone
                  feels confident and safe to explore
                </li>
              </ul>
            </div>
            <div className="flex flex-col gap-y-2">
              <h2 className="font-bold"> Why We Exist:</h2>

              <p>
                Because startup opportunities shouldn’t be limited to big cities
                or big networks. We believe in creating equal access and real
                connections — unlocking potential from every corner of the
                country.
              </p>
            </div>

            <p>
              Join Upfound — where you can match with minds, move with missions,
              and grow with a community that truly belongs to you.
            </p>
          </div>
        </div>
      </div>

      <div className="absolute bottom-20 left-0 right-0 xmd:bottom-10 z-[100] text-center">
        <h1 className="text-[100px] xsm:text-[130px]  sm:text-[200px] md:text-[240px] xmd:text-[300px] lg::text-[340px] xl:text-[400px] font-semibold text-gradient-orange-300 blur-[6px] xxs:blur-sm sm:blur-md md:blur-lg opacity-60 xmd:opacity-30  leading-[138%] ">
          Upfound
        </h1>
      </div>
    </div>
  );
};

export default AboutUs;

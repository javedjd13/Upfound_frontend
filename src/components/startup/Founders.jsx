import React from 'react'
import founder from '../../assets/founder.png'
import linkedin from '../../assets/icons/linkedin.svg'
import x from "../../assets/icons/x.svg"
import { Link } from 'react-router'

const Founders = ({data}) => {

    
        //       name: "James Doe",
        //       post: "Founder",
        //       university: "Harvard Business",
        //       linkedin: "https://in.linkedin.com/",
        //       x: "https://x.com/",
        //     },

  return (
    <div className="flex flex-col gap-y-3">
      <h2 className="text-lg font-semibold">Founder</h2>

      <div className="grid grid-cols-2 gap-4">
        {data.founders.slice(0,5).map((item , idx) => (
          <div key={idx} className="border border-lightgray-100 rounded-[10px] py-2 px-4 flex gap-x-2 justify-between items-center ">
            <div className="flex flex-col gap-y-[2px]">
              <h2 className="text-base font-medium">{item.name}</h2>
              <p className="text-sm font-normal">{`${item.post}, ${data.companyName} `}</p>
              <p className="text-sm font-normal">{item.university}</p>

              <div className="flex items-center gap-x-2 py-2">
                <Link to={item.linkedin} className="w-[18px] h-[18px]">
                  <img
                    src={linkedin}
                    alt="linkedin"
                    className="w-full h-full object-cover"
                  />
                </Link>

                <Link to={item.x} className="w-[18px] h-[18px]">
                  <img src={x} alt="x" className="w-full h-full object-cover" />
                </Link>
              </div>
            </div>

            {/* ---- pic --- */}

            <div className="w-[70px] h-[70px] rounded-full aspect-square">
              <img
                src={founder}
                alt={item.name}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Founders
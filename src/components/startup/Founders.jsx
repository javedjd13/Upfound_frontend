import React from 'react'
import profile from '../../assets/profile.png'

const Founders = ({data}) => {

    
  // console.log("founder: ", data);

  return (
    <div className="flex flex-col gap-y-3  ">
      <h2 className="text-[18px] text-[#414141] font-semibold">Founder</h2>

      <div className="flex gap-x-4 justify-between border border-lightgray-100 rounded-[10px] py-4 px-4 w-[250px]">
        <div className="flex flex-col gap-y-2">
          <h2 className="text-base text-[#000000] font-medium capitalize">{data?.name}</h2>
          <p className="text-sm text-[#000000] font-light">{`${data?.designation}, ${data.companyName} `}</p>
        </div>

        {/* ----- profile pic --- */}

        <div className='w-[70px] h-[70px] rounded-full '>

          <img src={data.profilePicture} alt="founder" className='w-full h-full object-cover rounded-full' />

        </div>
      </div>
    </div>
  );
}

export default Founders

  //  <div className="grid grid-cols-2 gap-4">
  //       {data.founders.slice(0,5).map((item , idx) => (
  //         <div key={idx} className="border border-lightgray-100 rounded-[10px] py-2 px-4 flex gap-x-2 justify-between items-center ">
  //           <div className="flex flex-col gap-y-[2px]">
  //             <h2 className="text-base font-medium">{item.name}</h2>
  //             <p className="text-sm font-normal">{`${item.post}, ${data.companyName} `}</p>
  //             <p className="text-sm font-normal">{item.university}</p>

  //             <div className="flex items-center gap-x-2 py-2">
  //               <Link to={item.linkedin} className="w-[18px] h-[18px]">
  //                 <img
  //                   src={linkedin}
  //                   alt="linkedin"
  //                   className="w-full h-full object-cover"
  //                 />
  //               </Link>

  //               <Link to={item.x} className="w-[18px] h-[18px]">
  //                 <img src={x} alt="x" className="w-full h-full object-cover" />
  //               </Link>
  //             </div>
  //           </div>

  //           {/* ---- pic --- */}

  //           <div className="w-[70px] h-[70px] rounded-full aspect-square">
  //             <img
  //               src={founder}
  //               alt={item.name}
  //               className="w-full h-full object-cover"
  //             />
  //           </div>
  //         </div>
  //       ))}
  //     </div>
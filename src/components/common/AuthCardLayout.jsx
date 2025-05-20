import React from 'react'

const AuthCardLayout = ({children}) => {
  return (
       <div className="w-full max-h-screen min-h-screen  flex items-center justify-center">
         {/* --------- main box ----- */}
   
         <div className="border-[0.5px] border-white-200  w-[464px] shadow-xl shadow-shadow-shade-100 rounded-[18px] bg-white-100 px-14 py-14 flex flex-col items-center   ">
    
       {children}
         </div>
       </div>
  )
}

export default AuthCardLayout
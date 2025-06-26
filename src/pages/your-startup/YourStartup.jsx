import React, { useState } from 'react'
import { useSelector } from "react-redux";

const YourStartup = () => {
    const { sidebarOpen } = useSelector((state) => state.handle);
    const [saveDetails , setSaveDetails] = useState(true);

    return (
      <div className="w-full h-full ">
        <div
          className={`flex pl-34 pr-24 gap-x-14  border-b border-lightgray-200 bg-white-100  justify-end text-base font-bold
            ${saveDetails ? "pt-2 pb-[10px]" : "pt-14"}
            `}
        >
          {/* --- btn grp ---- */}
          {saveDetails && (
            <div className="flex gap-x-6">
              <button className="py-[6px] px-4 border-[1.3px] border-black-100 rounded-[5px] text-black-100 hover:bg-black-100 hover:text-white-100 transition-all duration-300 ">
                Share
              </button>

              <button className="py-[6px] px-4 border-[1.3px] border-black-100 rounded-[5px] text-black-100 hover:bg-black-100 hover:text-white-100 transition-all duration-300 ">
                Edit
              </button>

              <button className="py-[6px] px-4 border-[1.3px] border-black-100 rounded-[5px] text-black-100 hover:bg-black-100 hover:text-white-100 transition-all duration-300 ">
                Delete
              </button>
            </div>
          )}
        </div>

        {/* ----- container ----- */}

        <div
          className={` pt-4  border
          ${sidebarOpen ? "w-[97%]" : "w-[88%]"}
              `}
        >
          {/* here we call form  */}
          Lorem ipsum, dolor sit amet consectetur adipisicing elit. Incidunt
          cupiditate ad ab explicabo nostrum iste fuga officia, voluptatibus
          voluptas fugiat quaerat soluta itaque eum assumenda repellat doloribus
          libero, odio est nemo aspernatur minima officiis excepturi illum
          quidem. Autem cum pariatur, repudiandae, quisquam amet ullam,
          provident optio expedita aliquid dicta voluptatum asperiores omnis
          consequuntur ratione placeat repellat id sed facilis sit doloremque
          aut vero. Ipsa, commodi voluptate labore, perspiciatis, voluptatem
          dignissimos veniam tempore non corporis error suscipit. Ipsam eaque
          voluptatem maiores voluptatum porro consequatur illo cumque blanditiis
          est minima recusandae ea quia quae similique, fugiat vitae incidunt
          quod odio pariatur suscipit id quis. Veritatis excepturi soluta
          tempora, nostrum maiores officia laudantium voluptates ipsam
          obcaecati, alias repellendus ad reiciendis modi, fugiat eveniet.
          Fugiat ex fugit praesentium deleniti doloribus totam dolore ut
          accusantium asperiores unde repudiandae iure labore facilis enim,
          assumenda velit officia tempora optio itaque. Distinctio aperiam
          exercitationem neque dolore, adipisci illo beatae tenetur, error
          consequuntur harum nemo odio et. Nam provident deleniti nobis maiores
          voluptatibus minima, quos ducimus numquam porro blanditiis,
          perspiciatis animi suscipit ipsum quia error eaque. Eaque
          necessitatibus reprehenderit corporis voluptate libero modi commodi
          vitae neque rem quos veniam hic eum, blanditiis voluptas nesciunt
          quaerat quisquam optio ut in illo. Repudiandae ut earum eaque magni
          omnis reprehenderit animi, exercitationem fugiat ullam est provident
          qui quod deserunt ducimus non iusto culpa at. Nesciunt explicabo iure
          ratione ipsam vero ipsa dolore expedita libero impedit. Laudantium non
          esse, cupiditate repudiandae pariatur repellendus facere cumque
          impedit fugit officia eius dolor beatae incidunt, libero commodi
          temporibus sed possimus quidem placeat, assumenda voluptatibus rem
          quibusdam labore! Impedit cumque ratione ullam, atque nisi omnis,
          quaerat iste similique consequuntur maxime rem libero nesciunt
          repellat aliquam id quod labore nihil, natus consequatur dignissimos
          modi harum. Expedita sequi voluptatibus commodi incidunt velit
          corporis. Laborum consequatur fugit dicta quasi voluptatum.
        </div>
      </div>
    );
}

export default YourStartup
import React from "react";
import { useSelector } from "react-redux";

const CompanyForm = () => {

          const { sidebarOpen } = useSelector((state) => state.handle);
  return (
    <div className="w-full h-full ">
      <div className="flex pl-34 gap-x-14 pt-7  border-b border-lightgray-200 bg-white-100  text-lg font-medium text-lightgray-text">
        hello 
      </div>

      {/* ----- container ----- */}

      <div
        className={` pt-4
        ${sidebarOpen ? "w-full" : "w-[88%]"}
            `}
      >
        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Incidunt
        cupiditate ad ab explicabo nostrum iste fuga officia, voluptatibus
        voluptas fugiat quaerat soluta itaque eum assumenda repellat doloribus
        libero, odio est nemo aspernatur minima officiis excepturi illum quidem.
        Autem cum pariatur, repudiandae, quisquam amet ullam, provident optio
        expedita aliquid dicta voluptatum asperiores omnis consequuntur ratione
        placeat repellat id sed facilis sit doloremque aut vero. Ipsa, commodi
        voluptate labore, perspiciatis, voluptatem dignissimos veniam tempore
        non corporis error suscipit. Ipsam eaque voluptatem maiores voluptatum
        porro consequatur illo cumque blanditiis est minima recusandae ea quia
        quae similique, fugiat vitae incidunt quod odio pariatur suscipit id
        quis. Veritatis excepturi soluta tempora, nostrum maiores officia
        laudantium voluptates ipsam obcaecati, alias repellendus ad reiciendis
        modi, fugiat eveniet. Fugiat ex fugit praesentium deleniti doloribus
        totam dolore ut accusantium asperiores unde repudiandae iure labore
        facilis enim, assumenda velit officia tempora optio itaque. Distinctio
        aperiam exercitationem neque dolore, adipisci illo beatae tenetur, error
        consequuntur harum nemo odio et. Nam provident deleniti nobis maiores
        voluptatibus minima, quos ducimus numquam porro blanditiis, perspiciatis
        animi suscipit ipsum quia error eaque. Eaque necessitatibus
        reprehenderit corporis voluptate libero modi commodi vitae neque rem
        quos veniam hic eum, blanditiis voluptas nesciunt quaerat quisquam optio
        ut in illo. Repudiandae ut earum eaque magni omnis reprehenderit animi,
        exercitationem fugiat ullam est provident qui quod deserunt ducimus non
        iusto culpa at. Nesciunt explicabo iure ratione ipsam vero ipsa dolore
        expedita libero impedit. Laudantium non esse, cupiditate repudiandae
        pariatur repellendus facere cumque impedit fugit officia eius dolor
        beatae incidunt, libero commodi temporibus sed possimus quidem placeat,
        assumenda voluptatibus rem quibusdam labore! Impedit cumque ratione
        ullam, atque nisi omnis, quaerat iste similique consequuntur maxime rem
        libero nesciunt repellat aliquam id quod labore nihil, natus consequatur
        dignissimos modi harum. Expedita sequi voluptatibus commodi incidunt
        velit corporis. Laborum consequatur fugit dicta quasi voluptatum.
      </div>
    </div>
  );
};

export default CompanyForm;


// import React from 'react'
// import ReactPaginate from 'react-paginate';


// const Pagination = ({
//   currentPage,
//   totalPages,
//   onPageChange,
//   pageRangeDisplayed = 5,
//   marginPagesDisplayed = 2,
// }) => (
//   <div className=" ">
//     <ReactPaginate
//       breakLabel="..."
//       nextLabel="Next"
//       previousLabel="Previous"
//       onPageChange={(selectedItem) => {
//         console.log("sece;ted item: ", selectedItem);
//         onPageChange(selectedItem.selected + 1); // convert to 1-based
//       }}
//       forcePage={(currentPage || 1) - 1} // keep UI in sync
//       pageCount={totalPages}
//       pageRangeDisplayed={pageRangeDisplayed}
//       marginPagesDisplayed={marginPagesDisplayed}
//       containerClassName="flex justify-center  gap-6"
//       pageClassName="px-3 py-1 border rounded hover:bg-orange-100 hover:border-orange-100  hover:text-white-100 transition-all duration-300"
//       activeClassName="py-1 px-3 bg-orange-100 text-white px-3 "
//       previousClassName="px-3 py-1 border rounded cursor-pointer hover:bg-orange-100 hover:border-orange-100 hover:text-white-100 transition-all duration-300"
//       nextClassName="px-3 py-1 border rounded cursor-pointer hover:bg-orange-100 hover:border-orange-100 hover:text-white-100 transition-all duration-300"
//       disabledClassName="opacity-50 cursor-not-allowed pointer-events-none"
//       breakClassName="px-3 py-1"
//     />
//   </div>
// );

// export default Pagination

import React from "react";
import ReactPaginate from "react-paginate";

const Pagination = ({
  currentPage = 1,
  totalPages = 1,
  onPageChange,
  pageRangeDisplayed = 5,
  marginPagesDisplayed = 2,
}) => {
  return (
    <div className="mt-8">
      <ReactPaginate
        breakLabel="..."
        nextLabel="Next"
        previousLabel="Previous"
        // onPageChange={(selectedItem) => onPageChange(selectedItem.selected + 1)}
        onPageChange={({ selected }) => onPageChange(selected + 1)} // selected is 0-based
        forcePage={(currentPage || 1) - 1}
        // keeps UI in sync with state (0-based)
        pageCount={totalPages}
        pageRangeDisplayed={pageRangeDisplayed}
        marginPagesDisplayed={marginPagesDisplayed}
        containerClassName="flex justify-center items-center gap-2 flex-wrap"
        // pageClassName="px-3 py-1 border cursor-pointer  rounded hover:bg-orange-100 hover:border-orange-100 hover:text-white transition-all duration-300"
        // activeClassName="bg-orange-100 text-white border border-orange-100  cursor-pointer "
        // previousClassName="px-3 py-1 border rounded cursor-pointer  hover:bg-orange-100 hover:border-orange-100 hover:text-white transition-all duration-300"
        // nextClassName="px-3 py-1 border rounded cursor-pointer hover:bg-orange-100 hover:border-orange-100 hover:text-white transition-all duration-300"
        // disabledClassName="opacity-50 cursor-not-allowed pointer-events-none"
        // breakClassName="px-2 py-1"

        pageClassName="inline-block cursor-pointer"
        pageLinkClassName="block px-3 py-1 border rounded hover:bg-orange-100 hover:border-orange-100 transition-all duration-300"
        activeLinkClassName="bg-orange-100 text-white"
        previousClassName="inline-block cursor-pointer"
        previousLinkClassName="block px-3 py-1 border rounded hover:bg-orange-100 hover:border-orange-100 transition-all duration-300"
        nextClassName="inline-block cursor-pointer"
        nextLinkClassName="block px-3 py-1 border rounded hover:bg-orange-100 hover:border-orange-100 transition-all duration-300"
        breakClassName="inline-block"
        breakLinkClassName="block px-3 py-1"
        disabledClassName="opacity-50 pointer-events-none"
      />
    </div>
  );
};

export default Pagination;

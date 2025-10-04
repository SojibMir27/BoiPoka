import React from "react";

const Banner = () => {
  return (
    <div className="flex justify-between items-center w-10/12 mx-auto p-8 bg-[#494646]/5 rounded mt-8">
      <div className="ml-40">
        <h1 className="text-3xl font-bold mb-5">
          Books to freshen up your bookshelf
        </h1>
        <button className="btn bg-[#23BE0A] text-white font-bold">
          View The List
        </button>
      </div>
      <div className="ml-10">
        <img className="w-8/12 rounded" src="/books.jpg" alt="" />
      </div>
    </div>
  );
};

export default Banner;

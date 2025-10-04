import React from "react";

const ErrorPage = () => {
  return (
    <>
      <div className="flex flex-col justify-center items-center mt-90">
        <p className="font-bold text-red-500">Page Not Found!</p>
        <p className="font-bold text-red-500 text-8xl">404</p>
      </div>
    </>
  );
};

export default ErrorPage;

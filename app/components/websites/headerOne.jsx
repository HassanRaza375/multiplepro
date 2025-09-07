import React from "react";

const headerOne = () => {
  return (
    <>
      <div className="website-one-container">
        <div className="flex items-center justify-between">
          <div className="text-[#2D2D2D] font-semibold text-xl leading-7">
            Logo
          </div>
          <div>
            <ul className="flex items-center text-[#2D2D2D] gap-[14px]">
              <li className="text-[17px] font-normal cursor-pointer">About</li>
              <li className="text-[17px] font-normal cursor-pointer">Work</li>
              <li className="text-[17px] font-normal cursor-pointer">
                Contact
              </li>
            </ul>
          </div>
        </div>
      </div>
    </>
  );
};

export default headerOne;

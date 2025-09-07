import React from "react";
import { IoLogoDiscord } from "react-icons/io5";
import { FaFacebookSquare } from "react-icons/fa";
import { RiBasketballLine } from "react-icons/ri";
import { BsInstagram } from "react-icons/bs";
import { FaBehance } from "react-icons/fa";

const footerOne = () => {
  return (
    <>
      <div className="website-one-container !pt-[42px] !pb-[86px]">
        <h2 className="mb-[24px] text-[#2D2D2D] font-semibold text-3xl">
          Lets work together
        </h2>
        <div className="grid grid-cols-12">
          <di className="col-span-6">
            <div className="max-w-[570px]">
              <p className="text-[17px] font-normal text-[#2D2D2D] leading-6">
                This is a template Figma file, turned into code using Anima.
                Learn more at AnimaApp.com This is a template Figma file, turned
                into code using Anima. Learn more at AnimaApp.com
              </p>
              <div className="flex items-center gap-[24px] mt-[42px]">
                <IoLogoDiscord className="text-[#000000] h-[26px] w-[36px] cursor-pointer" />
                <FaFacebookSquare className="text-[#000000] h-[26px] w-[36px] cursor-pointer" />
                <RiBasketballLine className="text-[#000000] h-[26px] w-[36px] cursor-pointer" />
                <BsInstagram className="text-[#000000] h-[26px] w-[36px] cursor-pointer" />
                <FaBehance className="text-[#000000] h-[26px] w-[36px] cursor-pointer" />
              </div>
            </div>
          </di>
          <div className="col-span-6 ml-[142px]">
            <div className="mb-[12px]">
              <input
                type="text"
                placeholder="Name"
                className="w-full focus-visible:outline-0 bg-[#F3F3F3] text-[17px] font-normal px-[24px] py-[16px]"
              />
            </div>
            <div className="mb-[24px]">
              <input
                type="email"
                placeholder="Email"
                className="w-full focus-visible:outline-0 bg-[#F3F3F3] text-[17px] font-normal px-[24px] py-[16px]"
              />
            </div>
            <div>
              <button className="bg-[#2D2D2D] max-w-[199px] w-full p-[24px] text-white text-xl font-semibold cursor-pointer">
                Submit
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default footerOne;

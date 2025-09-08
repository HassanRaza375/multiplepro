import React from "react";
import Image from "next/image";

const HeroSectionOne = () => {
  return (
    <>
      <div className="website-one-container">
        <div className="grid grid-cols-12">
          <div className="col-span-7">
            <div className="mb-[24px]">
              <span className="text-xl font-semibold text-[#2D2D2D]">
                Branding | Image making{" "}
              </span>
            </div>
            <div>
              <h1 className="text-[68px] font-semibold text-[#2D2D2D] mb-[24px]">
                Visual Designer
              </h1>
              <p className="text-[17px] text-[#2D2D2D] font-normal leading-[27px] max-w-[490px]">
                This is a template Figma file, turned into code using Anima.
                Learn more at AnimaApp.com
              </p>
            </div>
            <div className="mt-[48px]">
              <button className="bg-[#2D2D2D] max-w-[211px] w-full p-[24px] text-white text-xl font-semibold cursor-pointer">
                Contact
              </button>
            </div>
          </div>
          <div className="col-span-5">
            <div className="flex items-center justify-end">
              <Image
                src="/websites/mainImg_websiteOne.png"
                alt="My Company Logo"
                width={430}
                height={360}
                loading="lazy"
                className="w-full h-auto object-contain max-w-[430px] max-h-[360px]"
              />
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default HeroSectionOne;

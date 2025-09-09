import Image from "next/image";
import React from "react";
import { FaStar } from "react-icons/fa";

const Testimonials = () => {
  return (
    <>
      <div className="website-one-container !py-[42px]">
        <div className="mb-[42px]">
          <h2 className="text-center text-[32px] leading-10 text-[#2D2D2D] font-semibold">
            Testimonial
          </h2>
        </div>
        <div className="grid grid-cols-12 gap-[24px]">
          {[1, 2, 3, 4, 5, 6].map((e) => {
            return (
              <div className="col-span-12 sm:col-span-6 md:col-span-4" key={e}>
                <div className="bg-[#F3F3F3] p-[42px]">
                  <h2 className="text-[20px] leading-7 mb-[68px]">
                    This is a template Figma file, turned into code using Anima.
                    Learn more at AnimaApp.com
                  </h2>
                  <div className="flex gap-[16px]">
                    <Image
                      src={"/websites/profilepic.png"}
                      width={50}
                      height={50}
                      loading="lazy"
                      className="w-[50px] h-[50px] object-contain rounded-full"
                    />
                    <div>
                      <div className="flex items-center gap-[6px] mb-[11px] text-[#FFB800]">
                        <FaStar />
                        <FaStar />
                        <FaStar />
                        <FaStar />
                        <FaStar />
                      </div>
                      <h3 className="font-semibold text-[20px] text-[#2D2D2D] leading-7">
                        Gemma Nolen
                      </h3>
                      <p className="font-normal text-[17px] text-[#2D2D2D] leading-7">
                        Google
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
};

export default Testimonials;

import Image from "next/image";
import React from "react";

const Products = () => {
  return (
    <>
      <div className="website-one-container !py-[42px]">
        <div className="grid grid-cols-12 gap-[24px]">
          <div className="col-span-12 sm:col-span-6 md:col-span-4">
            <div className="flex items-center flex-col">
              <Image
                src={"/websites/product-design.png"}
                loading="lazy"
                width={124}
                height={124}
                className="mb-[42px]"
              />
              <h2 className="text-[27px] leading-10 text-[#2D2D2D]">
                Product Design
              </h2>
              <p className="text-[17px] leading-7 text-[#2D2D2D] text-center mt-[12px] max-w-[320px]">
                This is a template Figma file, turned into code using Anima.
                Learn more at AnimaApp.com
              </p>
            </div>
          </div>
          <div className="col-span-12 sm:col-span-6 md:col-span-4">
            <div className="flex items-center flex-col">
              <Image
                src={"/websites/visual-design.png"}
                loading="lazy"
                width={124}
                height={124}
                className="mb-[42px]"
              />
              <h2 className="text-[27px] leading-10 text-[#2D2D2D]">
                Visual Design
              </h2>
              <p className="text-[17px] leading-7 text-[#2D2D2D] text-center mt-[12px] max-w-[320px]">
                This is a template Figma file, turned into code using Anima.
                Learn more at AnimaApp.com
              </p>
            </div>
          </div>
          <div className="col-span-12 sm:col-span-6 md:col-span-4">
            <div className="flex items-center flex-col">
              <Image
                src={"/websites/art-direction.png"}
                loading="lazy"
                width={124}
                height={124}
                className="mb-[42px]"
              />
              <h2 className="text-[27px] leading-10 text-[#2D2D2D]">
                Art Direction
              </h2>
              <p className="text-[17px] leading-7 text-[#2D2D2D] text-center mt-[12px] max-w-[320px]">
                This is a template Figma file, turned into code using Anima.
                Learn more at AnimaApp.com
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Products;

import React from "react";
import Image from "next/image";

const CustomersLogos = () => {
  const companyLogos = [
    {
      src: "/websites/google.png",
      alt: "My Company Logo",
      width: 117,
      height: 38,
    },
    {
      src: "/websites/nike.png",
      alt: "My Company Logo",
      width: 86,
      height: 30,
    },
    {
      src: "/websites/apple.png",
      alt: "My Company Logo",
      width: 38,
      height: 47,
    },
    {
      src: "/websites/addidas.png",
      alt: "My Company Logo",
      width: 65,
      height: 44,
    },
    {
      src: "/websites/samsung.png",
      alt: "My Company Logo",
      width: 113,
      height: 17,
    },
  ];
  return (
    <>
      <div className="website-one-container !py-[42px]">
        <div className="flex items-center justify-between gap-4">
          {companyLogos.map((logo, index) => (
            <Image
              src={logo.src}
              alt="My Company Logo"
              width={logo.width}
              height={logo.height}
              loading="lazy"
              className="w-full h-auto object-contain max-w-[117px] max-h-[38px]"
            />
          ))}
        </div>
      </div>
    </>
  );
};

export default CustomersLogos;

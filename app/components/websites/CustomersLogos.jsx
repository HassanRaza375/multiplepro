import React from "react";
import Image from "next/image";

const CustomersLogos = () => {
  return (
    <>
      <div className="website-one-container !py-6">
        <div className="flex items-center justify-between gap-4">
          <Image
            src="/websites/google.png"
            alt="My Company Logo"
            width={117}
            height={38}
            loading="lazy"
            className="w-full h-auto object-contain max-w-[117px] max-h-[38px]"
          />
          <Image
            src="/websites/nike.png"
            alt="My Company Logo"
            width={86}
            height={30}
            loading="lazy"
            className="w-full h-auto object-contain max-w-[86px] max-h-[38px]"
          />
          <Image
            src="/websites/samsung.png"
            alt="My Company Logo"
            width={113}
            height={17}
            loading="lazy"
            className="w-full h-auto object-contain max-w-[113px] max-h-[17px]"
          />
          <Image
            src="/websites/apple.png"
            alt="My Company Logo"
            width={38}
            height={47}
            loading="lazy"
            className="w-full h-auto object-contain max-w-[38px] max-h-[47px]"
          />
          <Image
            src="/websites/addidas.png"
            alt="My Company Logo"
            width={65}
            height={44}
            loading="lazy"
            className="w-full h-auto object-contain max-w-[65px] max-h-[44px]"
          />
        </div>
      </div>
    </>
  );
};

export default CustomersLogos;

import Image from "next/image";
import React from "react";

const LatestWork = () => {
  const data = [
    {
      img: "/websites/project-1.png",
      title: "Project title",
      subtitle: "UI, Art drection",
    },
    {
      img: "/websites/project-2.png",
      title: "Project title",
      subtitle: "UI, Art drection",
    },
    {
      img: "/websites/project-3.png",
      title: "Project title",
      subtitle: "UI, Art drection",
    },
    {
      img: "/websites/project-4.png",
      title: "Project title",
      subtitle: "UI, Art drection",
    },
    {
      img: "/websites/project-5.png",
      title: "Project title",
      subtitle: "UI, Art drection",
    },
    {
      img: "/websites/project-6.png",
      title: "Project title",
      subtitle: "UI, Art drection",
    },
  ];
  return (
    <>
      <div className="website-one-container !py-[42px]">
        <div className="mb-[42px]">
          <h2 className="text-center text-[32px] leading-10 text-[#2D2D2D] font-semibold">
            Latest work
          </h2>
        </div>
        <div className="grid grid-cols-12 gap-[24px]">
          {data.map((e) => {
            return (
              <div className="col-span-6 sm:col-span-6 md:col-span-4">
                <div className="flex flex-col">
                  <Image
                    src={e.img}
                    className="mb-[24px]"
                    width={394}
                    height={330}
                  />
                  <h2 className="font-semibold text-[20px] leading-7 text-[#2D2D2D] mb-2">
                    {e.title}
                  </h2>
                  <p className="font-normal text-[17px] leading-7 text-[#2D2D2D]">
                    {e.subtitle}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
};

export default LatestWork;

"use client";
import React, { useState, useRef } from "react";
import { HiMagnifyingGlass } from "react-icons/hi2";
import { FaChevronDown } from "react-icons/fa";
import { FiMoon } from "react-icons/fi";

const Search = () => {
  const [filter, setFilter] = useState("All");
  const [searchValue, setSearchValue] = useState("");
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <div className="flex items-center gap-4 w-full">
        <div className="flex items-center border max-h-[38px] border-gray-300 rounded-md py-[11px] px-[11px]  focus-within:border-[#6C63FF] flex-1 text-[1rem] font-medium text-[#C3C1E5]">
          <input
            value={searchValue}
            onChange={(e) => setSearchValue(e.target.value)}
            type="text"
            placeholder="Search note..."
            className="w-full border-0 text-[#C3C1E5] outline-none"
          />
          <HiMagnifyingGlass className="text-[#6C63FF] h-[21px] w-[21px]" />
        </div>
        <div className="relative flex items-center bg-[#6C63FF] text-[white] focus-within:bg-[#534CC2] shadow-[0_0_4px_0_#6C63FF] border border-gray-300 rounded-md p-2 max-w-[120px] max-h-[38px] focus-within:border-[#6C63FF]">
          <input
            type="text"
            className="w-full text-lg font-medium text-[#F7F7F7] border-0 outline-none bg-transparent"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
          />
          <FaChevronDown
            className={`text-[white] h-[10px] w-[10px] cursor-pointer transition-transform duration-200 ${
              isOpen ? "rotate-180" : ""
            }`}
            onClick={() => setIsOpen(!isOpen)}
          />

          {isOpen && (
            <div className="rounded-[5px] border h-max w-full border-[#6C63FF] absolute bottom-0 z-10 top-full left-0 bg-[#F7F7F7] text-[#6C63FF] py-[8.4px]">
              <ul className="text-[16px]">
                <li
                  className="hover:bg-[#dbd9f9] px-[5px] py-[4px] cursor-pointer"
                  onClick={() => {
                    setFilter("All");
                    setIsOpen(false);
                  }}
                >
                  All
                </li>
                <li
                  className="hover:bg-[#dbd9f9] px-[5px] py-[4px] cursor-pointer"
                  onClick={() => {
                    setFilter("Complete");
                    setIsOpen(false);
                  }}
                >
                  Complete
                </li>
                <li
                  className="hover:bg-[#dbd9f9] px-[5px] py-[4px] cursor-pointer"
                  onClick={() => {
                    setFilter("Incomplete");
                    setIsOpen(false);
                  }}
                >
                  Incomplete
                </li>
              </ul>
            </div>
          )}
        </div>

        <div className="p-2 max-w-[38px] bg-[#6C63FF] rounded-md hover:bg-[#534CC2] cursor-pointer">
          <FiMoon className="text-[white] h-[22px] w-[22px]" />
        </div>
      </div>
    </>
  );
};

export default Search;

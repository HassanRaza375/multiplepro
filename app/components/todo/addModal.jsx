import React from "react";

const addModal = ({ closeModal }) => {
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/50 z-40">
      <div className="max-w-[500px] rounded-2xl bg-[#F7F7F7] p-[18px] absolute top-[21%] w-full left-1/2 -translate-x-1/2 z-50">
        <h2 className="text-[#252525] text-2xl font-medium mb-[25px] text-center">
          New Note
        </h2>

        <div className="mb-[128px]">
          <input
            type="text"
            placeholder="Input your note..."
            className="focus-visible:outline-0 rounded-[5px] border border-[#6C63FF] text-[16px] text-[#C3C1E5] w-full py-[11px] px-[16px]"
          />
        </div>

        <div className="flex justify-between items-center gap-2">
          <button
            className="cursor-pointer w-full text-[#6C63FF] p-[6px] max-w-[110px] rounded-[5px] text-lg font-medium leading-normal border border-[#6C63FF] bg-white"
            onClick={closeModal}
          >
            Cancel
          </button>
          <button className="cursor-pointer w-full text-white p-[6px] max-w-[110px] rounded-[5px] text-lg font-medium leading-normal border border-[#6C63FF] bg-[#6C63FF]">
            Apply
          </button>
        </div>
      </div>
    </div>
  );
};

export default addModal;

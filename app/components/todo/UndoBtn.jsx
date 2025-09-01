import { useEffect, useState } from "react";
import { AiOutlineRollback } from "react-icons/ai";

export default function UndoButton() {
  const [timeLeft, setTimeLeft] = useState(5);

  useEffect(() => {
    if (timeLeft > 0) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [timeLeft]);

  return (
    <div className="absolute left-[50%] bottom-2.5 w-max flex items-center gap-[15px] bg-[#6C63FF] py-[7px] px-[9px] rounded-[4px] border-2 border-[#6C63FF] text-white hover:bg-[#534CC2] hover:border-[#534CC2] cursor-pointer">
      {timeLeft > 0 && (
        <div className="relative w-[28px] h-[28px] flex items-center justify-center">
          <svg className="absolute top-0 left-0 w-full h-full -rotate-90">
            <circle
              className="text-white opacity-30"
              stroke="currentColor"
              strokeWidth="2"
              fill="transparent"
              r="13"
              cx="14"
              cy="14"
            />
            <circle
              className="text-white"
              stroke="currentColor"
              strokeWidth="2"
              fill="transparent"
              r="13"
              cx="14"
              cy="14"
              strokeDasharray={2 * Math.PI * 13}
              strokeDashoffset={(2 * Math.PI * 13 * (2 - timeLeft)) / 2}
              style={{ transition: "stroke-dashoffset 1s linear" }}
            />
          </svg>
          <span className="font-bold text-[14px]">{timeLeft}</span>
        </div>
      )}
      <div className="flex items-center gap-[3px] text-white font-normal text-[16px]">
        Undo <AiOutlineRollback className="h-[20px] w-[20px]" />
      </div>
    </div>
  );
}

"use client";
import React from "react";
import Search from "../components/todo/search";
import { SlPencil } from "react-icons/sl";
import { BsTrash } from "react-icons/bs";
import { GoPlus } from "react-icons/go";
import { useState } from "react";
import Image from "next/image";
import UndoButton from "../components/todo/UndoBtn";

const Todo = () => {
  const [tododata, settododata] = useState([
    { id: 1, text: "Sample Task 1", completed: false },
    { id: 2, text: "Sample Task 2", completed: true },
    { id: 3, text: "Sample Task 3", completed: true },
  ]);
  const [showHideTImer, setShowHideTimer] = useState(false);
  const handleAddTask = () => {
    const newTaskId = tododata.length + 1;
    settododata([...tododata, newTaskId]);
  };
  const handleDeleteTask = (id) => {
    settododata(tododata.filter((taskId) => taskId !== id));
    setShowHideTimer(true);
    setTimeout(() => {
      setShowHideTimer(false);
    }, 5000);
  };
  return (
    <>
      <div className="container mx-auto pt-[40px] max-w-[750px] h-dvh relative px-4">
        <div className="flex justify-center items-center">
          <h1 className="text-[#252525] text-2xl font-bold mb-[18px]">
            TODO LIST
          </h1>
        </div>
        <Search />
        <div className="max-w-[520px] mx-auto mt-[30px]">
          <ul>
            {tododata.map((task) => (
              <li
                key={task.id}
                className="pb-[17px] border-b border-b-[#6C63FF] mb-[17px] cursor-pointer group"
              >
                <div className="flex items-center justify-start">
                  <div className="flex items-center gap-[17px]">
                    <input
                      type="checkbox"
                      id={`c${task.id}`}
                      className="h-[26px] w-[26px] accent-[#6C63FF] cursor-pointer"
                      checked={task.completed}
                      onChange={() =>
                        setTododata((prev) =>
                          prev.map((t) =>
                            t.id === task.id
                              ? { ...t, completed: !t.completed }
                              : t
                          )
                        )
                      }
                    />
                    <label
                      htmlFor={`c${task.id}`}
                      className={`text-[20px] font-bold cursor-pointer ${
                        task.completed
                          ? "line-through text-[#25252580]"
                          : "text-[#252525]"
                      }`}
                    >
                      {task.text}
                    </label>
                  </div>

                  <span className="flex items-center gap-2.5 ml-auto cta-btn opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                    <SlPencil className="h-[18px] w-[18px] text-[#CDCDCD] hover:text-[#6C63FF] cursor-pointer" />
                    <BsTrash
                      onClick={() => handleDeleteTask(task.id)}
                      className="h-[18px] w-[18px] text-[#CDCDCD] hover:text-[#E50000] cursor-pointer"
                    />
                  </span>
                </div>
              </li>
            ))}
          </ul>
          {/* illustration */}
          {tododata.length === 0 && (
            <div className="flex items-center flex-col justify-center text-[#252525] font-normal">
              <Image
                src="/no-record.png"
                alt="todo-illustration"
                height="174"
                width="221"
                loading="eager"
              />
              <span className="text-[20px] mt-[20px]">Empty...</span>
            </div>
          )}
        </div>
        <div className="rounded-full bg-[#6C63FF] shadow-[0_0_4px_0_#6C63FF] border-2 border-transparent hover:border-[#6C63FF] hover:bg-[#534CC2] text-white h-[50px] w-[50px] flex justify-center items-center absolute bottom-[32px] right-[10px] cursor-pointer">
          <GoPlus className="h-[24px] w-[24px]" />
        </div>
        {/* show counter */}
        {showHideTImer && <UndoButton />}
      </div>
    </>
  );
};

export default Todo;

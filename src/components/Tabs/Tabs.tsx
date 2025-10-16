"use client";
import React, { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";

interface TabsProps {
  activeT : number;
  onChangeT : (index : number)=>void
}

const Tabs : React.FC<TabsProps> = ({activeT , onChangeT}) => {
  const [active, setActive] = useState<number>(0); 
  const [open, setOpen] = useState(false); 

  const buttons = [
    "دیفای",
    "حریم خصوصی",
    "متاورس",
    "قابل استخراج",
    "میم کوین",
    "استیبل کوین",
    "توکن",
    "iCO",
  ];

  return (
    <div className="container mx-auto flex flex-col items-center text-center">
      {/* فقط در حالت موبایل */}
      <div className="relative w-full md:hidden">
        <button
          onClick={() => setOpen(!open)}
          className="w-[97%] mx-auto flex flex-row-reverse justify-between items-center bg-[#1652F0] text-white font-semibold p-3 rounded-xl shadow-md"
        >
          {buttons[active]}
          {open ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
        </button>

        {/* mobile */}
        {open && (
          <div className="absolute top-full right-0 w-full bg-white shadow-lg rounded-xl mt-2 z-10">
            {buttons.map((btn, index) => (
              <button
                key={index}
                onClick={() => {
                  onChangeT(index);
                  setActive(index);
                  setOpen(false);
                }}
                className={`block w-full text-right px-4 py-2 rounded-lg transition ${
                  active === index
                    ? "bg-blue-100  font-semibold"
                    : "hover:bg-gray-100"
                }`}
              >
                {btn}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* desktop */}
      <div className="container mx-auto hidden md:flex justify-between flex-row-reverse mt-4 gap-2 xl:pr-7 md:mb-8 lg:mb-0">
        {buttons.map((btn, index) => (
          <button
            key={index}
            onClick={() => {setActive(index);onChangeT(index)}}
            className={`lg:w-[130px] md:w-[85px] md:h-[47px] rounded-2xl cursor-pointer transition-all duration-250 shadow-xl md:text-[12px] lg:text-[16px] ${
              active === index
                ? "bg-[#1652F0] text-white shadow-blue-300"
                : "bg-[#F7F7F7] hover:bg-cyan-100"
            }`}
          >
            {btn}
          </button>
        ))}
      </div>
    </div>
  );
}

export default Tabs;
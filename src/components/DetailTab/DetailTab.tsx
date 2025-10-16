"use client"
import React from "react";
import Image from "next/image";

function DetailTab() {
  return (
    <div className="container mx-auto shadow-xl flex justify-between flex-row-reverse text-center items-center bg-[#E3E7EC] md:h-[90px] rounded-md md:mt-[41px]">
      <h3 className="md:w-[255px] ">نام رمز ارز</h3>
      <h3 className="md:w-[255px]">ارزش دلاری</h3>
      <h3 className="md:w-[255px]">تغییر روزانه</h3>
      <h3 className="md:w-[255px]">خرید از والت</h3>
      <h3 className="md:w-[255px]">خرید از والت</h3>
      <div className="flex flex-row-reverse bg-white  m-3 pr-2 rounded-md items-center md:w-[255px]">
        <img src="/z.png" alt="searching" className="w-[16px] h-[16px]" />
        <input type="text" placeholder="...جستجو" className="border-none outline-none text-right  w-full md:w-[244px] md:h-[63px] pr-1" />
      </div>
    </div>
  );
}

export default DetailTab;

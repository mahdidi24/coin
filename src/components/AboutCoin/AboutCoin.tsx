"use client";
import React from "react";
import { useQuery } from "@tanstack/react-query";
import { fetchCoinsDetail } from "@/services/coinService";

function AboutCoin({ currencyCode }: { currencyCode: string }) {
  const { data } = useQuery({
    queryKey: ["coin", currencyCode],
    queryFn: () => fetchCoinsDetail(currencyCode),
  });

  return (
    <div className="container mx-auto  flex flex-col lg:flex lg:flex-row-reverse lg:justify-between text-right  justify-center  mt-[160px] mb-[116px] items-center p-3">
      <div className="lg:w-[50%] lg:flex-1 ">
        <div className="flex flex-row-reverse font-bold text-[30px] mb-7 justify-center lg:justify-normal lg:hidden ">
          <p className="ml-1 ">درباره</p>
          <p className="text-[#0D1A8E]">{data?.fa_name}</p>
        </div>
        <div className="leading-8 lg:flex items-center">
          <div className="lg:w-[50%] lg:flex-1 justify-center flex">
            <img src="/bitimg.png" alt="" />
          </div>
          <div className="lg:w-[50%] flex lg:flex-col-reverse mt-[40px] lg:mt-0 text-[12px] sm:text-[14px] lg:text-[14px]">
          <p>{data?.about}</p>
          <div className="lg:flex flex-row-reverse font-bold text-[30px] mb-7 justify-center lg:justify-normal hidden">
          <p className="ml-1 ">درباره</p>
          <p className="text-[#0D1A8E]">{data?.fa_name}</p>
        </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AboutCoin;

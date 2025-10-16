"use client"
import React from "react";
import { useQuery } from "@tanstack/react-query";
import { fetchCoinsDetail } from "@/services/coinService";

function MoreAboutCoin({ currencyCode }: { currencyCode: string }) {
  const { data } = useQuery({
    queryKey: ["coin", currencyCode],
    queryFn: () => fetchCoinsDetail(currencyCode),
  });



  return (
    <div className="text-right container mx-auto mb-[110px] p-2 sm:p-0">
      <div className="font-bold text-[20px] sm:text-[30px] mb-[50px] flex flex-row-reverse justify-center lg:justify-normal">
        <p>توضیحات بیشتر درباره</p>
        <p className="mr-2">{data?.fa_name}</p>
      </div>

      <div className="lg:text-[16px] sm:text-[14px] text-[12px] leading-8">
        <p>
         {data?.about}
        </p>
      </div>
    </div>
  );
}

export default MoreAboutCoin;

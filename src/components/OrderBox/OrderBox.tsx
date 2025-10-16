"use client"
import React from "react";
import { useQuery } from "@tanstack/react-query";
import { fetchCoinsDetail } from "@/services/coinService";




function OrderBox({currencyCode}: {currencyCode: string}) {

    const { data, isLoading, isError } = useQuery({
    queryKey: ["coin", currencyCode],
    queryFn: () => fetchCoinsDetail(currencyCode),
  });

  if (isLoading) return <p>در حال بارگذاری...</p>;
  if (isError) return <p>خطا در دریافت اطلاعات</p>;


  return (
    <div className="container mx-auto shadow-[0px_4px_10px_0px_#0D1A8E14] rounded-3xl lg:p-10 sm:p-6 p-3 sm:w-full sm:flex flex-row-reverse my-[60px] w-[90%]">
      {/* Right side */}
      <div className="sm:w-[50%] pl-5 sm:border-l-1 border-[#EBEBEB]">
        <div className=" border-b-1 border-[#EBEBEB]">
          <div className="text-right">
            <p className="mb-[25px] font-bold lg:text-[16px] text-[14px]">قیمت لحظه ای </p>
          </div>
          <div className="flex items-center flex-row-reverse justify-between mb-5">
            <div className="flex flex-row-reverse items-center text-right lg:text-[16px] text-[14px]">
              <img className="w-[73px] rounded-full" src={data?.icon} alt="" />
              <div className="mr-2 leading-9">
                <p className="font-bold lg:text-[16px] md:text-[14px]">{data?.fa_name}</p>
                <p className="lg:text-[16px] md:text-[14px]">{data?.currency_code}</p>
              </div>
            </div>
            <div className="items-center leading-9 lg:text-[16px] text-[14px]">
              <p className="font-bold ">{data?.irt_price} تومان</p>
              <p>${data?.price}</p>
            </div>
          </div>
        </div>
        <div className="flex flex-row-reverse justify-between mt-5 leading-12 lg:text-[16px] text-[12px]">
          <div className="text-right">
            <ul>
              <li>تغییر قیمت امروز </li>
              <li>خرید بیت کوین</li>
              <li>فروش بیت کوین</li>
              <li>بالاترین قیمت 24 ساعته </li>
              <li>پایین ترین قیمت 24 ساعته </li>
            </ul>
          </div>
          <div>
            <ul>
              <li className={`text-[#147D03] ${
                  Number(data?.daily_change_percent) >= 0
                    ? "text-[#147D03]"
                    : "text-[#EF4040]"
                }`}>{data?.daily_change_percent}</li>
              <li className="flex flex-row-reverse justify-between">
                <p className="text-[#147D03]">{data?.buy_irt_price}</p>
                <p>تومان</p>
              </li>
              <li className="flex flex-row-reverse justify-between"> 
                <p className="text-[#FF6868]">{data?.sell_irt_price}</p>
                <p>تومان</p>
              </li>
              <li className="flex flex-row-reverse justify-between ">
                <p className="text-[#147D03]">1.000.000.000</p>
                <p>تومان</p>
              </li>
              <li className="flex flex-row-reverse justify-between">
                <p className="text-[#FF6868]">1.000.000.000</p>
                <p>تومان</p>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* left side */}
      <div className="sm:pr-5 sm:w-[50%] lg:text-[16px] md:text-[14px] border-t-1 border-[#EBEBEB] mt-5 sm:mb-0 sm:border-0">
        <div>
          <div className="text-right mb-4 font-bold mt-5 sm:mt-0 lg:text-[16px] text-[14px]">
            <p>ارسال می کنید</p>
          </div>
        </div>

        <div className="bg-[#F6F4F4] text-right h-[47px] rounded-4xl flex flex-row-reverse justify-between p-2 items-center">
          <input
            className="outline-none pr-2 w-[50%] rtltest"
            type="text"
            placeholder="مقدار را وارد کنید"
          />

          <div className="pr-2 border-r flex flex-row-reverse w-full flex-1">
            <img className="ml-2" src="/irn.png" alt="" />
            <select className=" w-full outline-none cursor-pointer" name="تومان" id="">
              <option value="">تومان</option>
              <option value="">دلار</option>
              <option value="">یورو</option>
            </select>
          </div>
        </div>

        <div className="">
          <button className="bg-[#E8E8E8] mt-[40px] w-[40px] h-[40px] rounded-[50%] flex items-center justify-center cursor-pointer">
            <img src="/swap.png" alt="" />
          </button>
        </div>

        <div className="text-right mb-4 font-bold lg:text-[16px] text-[14px]">
            <p>دریافت می کنید</p>
          </div>

        <div className="bg-[#F6F4F4] text-right h-[47px] rounded-4xl flex flex-row-reverse justify-between p-2 items-center">
          <input
            className="outline-none pr-2 w-[50%] rtltest"
            type="text"
            placeholder="مقدار را وارد کنید"
          />

          <div className="pr-2 border-r flex flex-row-reverse w-full flex-1 lg:text-[16px] sm:text-[14px] text-[12px]">
            <img className="ml-2 w-[26px] rounded-full" src={data?.icon} alt="" />
            <select className=" w-full outline-none cursor-pointer " name="تومان" id="">
              <option value="">بیت‌کوین</option>
              <option value="">بیت‌کوین</option>
              <option value="">بیت‌کوین</option>
            </select>
          </div>
        </div>

        <div className="flex flex-row-reverse justify-between mt-[25px] leading-8 font-bold lg:text-[16px] sm:text-[14px] text-[12px]">
        <ul className="text-right">
            <li>نرخ ارز یک</li>
            <li>نرخ ارز دو</li>
        </ul>
        <ul>
            <li>5.600 دلار</li>
            <li>49.750 تومان</li>
        </ul>
        </div>

        <button className="text-center w-full h-[47px] border-[#0D1A8E] border-1 rounded-4xl mt-3 cursor-pointer hover:shadow-[#0D1A8E] shadow-lg duration-300 ">
            ادامه خرید
        </button>

      </div>
    </div>
  );
}

export default OrderBox;

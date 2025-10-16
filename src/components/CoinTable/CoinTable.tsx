"use client";
import React, { useEffect, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import Pagination from "../Pagination/Pagination";
import { PaginationProps } from "../Pagination/Pagination";
import Tabs from "../Tabs/Tabs";
import Link from "next/link";
import { fetchCoins } from "@/services/coinService";

export interface Coin {
  id: number;
  currency_code: string;
  en_name: string;
  fa_name: string;
  price: string;
  rate: number;
  buy_irt_price: string;
  sell_irt_price: string;
  irt_price: string;
  daily_change_percent: string;
  icon: string;
  about: string;
}

function CoinTable() {
  const [page, setPage] = useState(1);
  const [open, setOpen] = useState<number | null>(null);
  const [activeT, setActiveT] = useState<number>(0);
  const [searchValue , setsearchValue] = useState("")
  const [debouncedSearch , setDebouncedSearch ] = useState("")


  useEffect(()=>{
    const timer = setTimeout(()=>{
      setDebouncedSearch(searchValue)
    },1000)
    return ()=> clearTimeout(timer)
  },[searchValue])

  const { data, isLoading, isError, isFetching } = useQuery({
    queryKey: ["coins", page , debouncedSearch],
    queryFn: () => fetchCoins(page , debouncedSearch),
  });

  useEffect(() => {
    if (!isFetching) {
      // window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, [page, isFetching]);
  
  

  if (isLoading) return <p className="text-center">در حال بارگذاری...</p>;
  if (isError)
    return <p className="text-center text-red-500">خطا در دریافت داده‌ها</p>;

  const coins: Coin[] = data?.items || [];
  const totalPagenum = data?.total_page || 1;

  const totalPagesArray = Array.from({ length: totalPagenum }, (_, i) => i + 1);
  // console.log(totalPagesArray);

  // desktop and tablet view
  const TableView =  (
      <div className="container md:block hidden mx-auto shadow-xl">
        <div className=" flex justify-between flex-row-reverse text-center items-center bg-[#E3E7EC] lg:h-[90px] rounded-md lg:mt-[41px]">
          <h3 className="lg:w-[255px] md:w-[128px] sm:w-[106px]">
            نام رمز ارز
          </h3>
          <h3 className="lg:w-[255px] md:w-[128px] sm:w-[106px]">ارزش دلاری</h3>
          <h3 className="lg:w-[255px] md:w-[128px] sm:w-[106px]">
            تغییر روزانه
          </h3>
          <h3 className="lg:w-[255px] md:w-[128px] sm:w-[106px]">
            خرید از والت
          </h3>
          <h3 className="lg:w-[255px] md:w-[128px] sm:w-[106px]">
            خرید از والت
          </h3>
          <div className="flex flex-row-reverse bg-white  m-3 pr-2 rounded-md items-center lg:w-[255px] md:w-[128px] sm:w-[106px]">
            <img src="/z.png" alt="searching" className="w-[16px] h-[16px]" />
            <input
              type="search"
              onChange={(e)=>setsearchValue(e.target.value)}
              value={searchValue}
              placeholder="...جستجو"
              className="border-none outline-none text-right  w-full  md:h-[63px] sm:h-[50px] pr-1"
            />
          </div>
        </div>
        {coins.map((coin: Coin) => (
          <div
            className={` flex justify-between flex-row-reverse items-center text-[14px] lg:h-[97px]  odd:bg-white even:bg-[#F7F7F7] rounded-md text-center`}
            key={coin.id}
          >
            <div className="lg:w-[255px] md:w-[128px]">
              <div className="flex flex-row-reverse items-center justify-center md:mx-auto md:pr-4 lg:pr-6 xl:pr-12 2xl:pr-18">
                <img
                  className="lg:w-[37px] sm:w-[33px] rounded-full"
                  src={coin.icon}
                  alt="coin"
                />
                <div className="p-1 text-right md:ml-auto lg:text-[14px] sm:text-[12px]">
                  <p>{coin.fa_name}</p>
                  <p>{coin.currency_code}</p>
                </div>
              </div>
            </div>

            <div className="lg:w-[255px] md:w-[128px] flex justify-center items-center text-center">
              <p className="sm:w-[123px] md:pl-3 lg:pl-0">{coin.price}$</p>
            </div>

            <div className="lg:w-[255px] md:w-[128px] flex justify-center items-center text-center">
              <p
                className={`sm:w-[123px] md:pl-3 lg:pl-0 xl:pl-5 ${
                  Number(coin.daily_change_percent) >= 0
                    ? "text-[#147D03]"
                    : "text-[#EF4040]"
                }`}
              >
                {coin.daily_change_percent}
              </p>
            </div>

            <div className="lg:w-[255px] md:w-[128px] flex justify-center items-center text-center">
              <p className=" sm:w-[123px] md:pl-5 lg:pl-0 xl:pl-6">
                {coin.buy_irt_price}
              </p>
            </div>

            <div className="lg:w-[255px] md:w-[128px] flex justify-center items-center text-center">
              <p className=" sm:w-[123px] md:pl-7 lg:pl-0 xl:pl-7">
                {coin.sell_irt_price}
              </p>
            </div>

            <div className="lg:w-[255px] md:w-[128px] flex justify-center items-center md:p-2 md:ml-2">
              <Link href={`/coind/${coin.currency_code}`}>
                  <button className="md:w-[130px] sm:w-[70px] md:h-[47px] bg-[#1652F0] rounded-md text-white shadow-xl cursor cursor-pointer hover:shadow-indigo-300 duration-400">
                  معامله
                </button>
                </Link>
            </div>
          </div>
        ))}
      </div>
    );

  // mobile view
  const MobileAccordion: React.FC = () => {
    return (
      <div className="block md:hidden container mx-auto p-2 text-[12px]">
        <div className="grid grid-cols-3 text-center font-bold text-[14px] h-[64px] items-center bg-[#E3E7EC] rounded mb-1">
          <div>تغییر روزانه</div>
          <div>ارزش دلاری</div>
          <div>نام رمز ارز</div>
        </div>
        {coins.map((coin) => (
          <div
            key={coin.id}
            className="shadow-md rounded-md mb-3 overflow-hidden odd:bg-white even:bg-[#F7F7F7]"
          >
            <div
              className="grid grid-cols-3 text-center justify-between flex-row-reverse items-center p-3 cursor-pointer "
              onClick={() => setOpen(open === coin.id ? null : coin.id)}
            >
              <div>
                <p
                  className={`pr-3 ${
                    Number(coin.daily_change_percent) >= 0
                      ? "text-[#147D03]"
                      : "text-[#EF4040]"
                  }`}
                >
                  {coin.daily_change_percent}
                </p>
              </div>
              <div>
                <p className="font-bold">{coin.price}$</p>
              </div>
              <div className="flex flex-row-reverse items-center  ">
                <img
                  src={coin.icon}
                  className="w-8 h-8 rounded-full ml-2"
                  alt="icon"
                />
                <div className="text-right">
                  <p className="font-semibold">{coin.fa_name}</p>
                  <p className=" text-gray-500">{coin.currency_code}</p>
                </div>
              </div>
            </div>

            {open === coin.id && (
              <div className="p-3 text-right  text-sm leading-7">
                <div className="flex flex-row-reverse justify-between">
                  <div>
                    <p>فروش به والت </p>
                    <p>خرید از والت </p>
                  </div>
                  <div>
                    <p>{coin.sell_irt_price} تومان</p>
                    <p>{coin.buy_irt_price} تومان</p>
                  </div>
                </div>
                <Link href={`/coind/${coin.currency_code}`}>
                  <button className="w-full mt-2 bg-[#1652F0] text-white rounded-md py-2">
                    معامله
                  </button>
                </Link>
              </div>
            )}
          </div>
        ))}
      </div>
    );
  };

  return (
    <>
      <Tabs activeT={activeT} onChangeT={setActiveT} />

      {activeT === 0 ? (
        <>
          {TableView}

          <MobileAccordion />

          <Pagination
            currentPage={page}
            totalPages={totalPagenum}
            onPageChange={setPage}
          />
        </>
      ) : (
        ""
      )}
    </>
  );
}

export default CoinTable;

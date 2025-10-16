"use client";
import React, { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { fetchCoinChart, ChartItem } from "@/services/coinService";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  Area,
  AreaChart,
  ComposedChart,
} from "recharts";


const Chart = ({ currencyCode }: { currencyCode: string }) => {


  const [period , setPeriod] = useState("24h")

  const { data, isLoading, error } = useQuery<ChartItem[]>({
    queryKey: ["coinChart", currencyCode , period],
    queryFn: () => fetchCoinChart(currencyCode, period),
    // enabled: !!currencyCode,
  });

    if (isLoading) return <img className="container mx-auto animate-spin w-[50px] flex items-center " src="/loading.png" alt="" />;
    if (error) return <div className="text-center">Error loading chart</div>;
    if (!data || data.length === 0) return <div className="text-center">No chart data available</div>;

  return (
    <div className="container mx-auto mb-10">
      <h3 className="lg:text-right font-bold text-[20px] text-center mb-10 md:text-[30px]">
        نمودار قیمت بیت‌کوین و نرخ برابری تومان
      </h3>
      <div className="bg-white rounded-2xl shadow-[0_4px_12px_rgba(0,0,0,0.05)] p-6">
        <div className="flex justify-between flex-row-reverse items-center  mr-[50px] border-b-1 pb-8 mb-8 border-[#F1F1F1] ml-12">
          <div className="flex gap-4 text-sm text-blue-700 font-medium flex-row-reverse justify-end">
            <span className={`cursor-pointer ${period === "24h" ? "text-blue-800 font-bold underline" : ""}`} onClick={()=>setPeriod("24h")}>۲۴ ساعته</span>
            <span className={`cursor-pointer ${period === "1w" ? "text-blue-800 font-bold underline" : ""}`} onClick={()=>setPeriod("1w")}>۱ هفته</span>
            <span className={`cursor-pointer ${period === "1m" ? "text-blue-800 font-bold underline" : ""}`} onClick={()=>setPeriod("1m")}>۱ ماه</span>
            <span className={`cursor-pointer ${period === "1y" ? "text-blue-800 font-bold underline" : ""}`} onClick={()=>setPeriod("1y")}>
              ۱ سال
            </span>
          </div>
          <div></div>
        </div>

        <ResponsiveContainer width="100%" height={350}>
          <ComposedChart data={data} margin={{ top: 5, right: 50, left: 50, bottom: 5 }}>
            <YAxis yAxisId="left" orientation="left" mirror />
            <YAxis yAxisId="right" orientation="right"  mirror/>
            <XAxis dataKey={"date"} hide/>
            <CartesianGrid strokeDasharray="3 3" vertical={false} horizontalCoordinatesGenerator={(props) => props.height > 320 ? [90, 175, 260] : [100, 200]} />

              <Tooltip/>
            <Area
              yAxisId="right"
              dataKey="price"
              stroke="#F7931A"
              fill="#F7931A1A"
              strokeWidth={2}
              dot={false}
            />
            <Line yAxisId="left"
              dataKey="irt_price"
              stroke="#1652F0"
              strokeWidth={2}
              dot={false}/>
          </ComposedChart>
        </ResponsiveContainer>

        <div className="mt-15">
          <ResponsiveContainer width="100%" height={100}>
            <AreaChart data={data} margin={{ top: 5, right: 50, left: 50, bottom: 5 }}>
            <YAxis yAxisId="right" orientation="right" mirror/>
            <XAxis dataKey={"date"}/>
            <Tooltip/>
            <Area yAxisId="right"
              dataKey="usd_price"
              stroke="#4BB543"
              fill="#EEFCEC80"
              strokeWidth={2}
              dot={false}/>
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="flex justify-center items-center gap-6 text-sm mt-2 border-t-1 pt-3 border-[#F1F1F1]">
          <span className="flex items-center gap-1">
            <span className="w-3 h-3 bg-orange-400 rounded-full"></span> قیمت
            بیت‌کوین
          </span>
          <span className="flex items-center gap-1">
            <span className="w-3 h-3 bg-blue-500 rounded-full"></span> برابری
            تومان
          </span>
          <span className="flex items-center gap-1">
            <span className="w-3 h-3 bg-green-500 rounded-full"></span> نرخ دلار
          </span>
        </div>
      </div>
    </div>
  );
};

export default Chart;

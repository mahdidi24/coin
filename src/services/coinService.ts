import api from "./api";
import { Coin } from "@/components/CoinTable/CoinTable";

export interface ChartItem {
  price: string;
  irt_price: string;
  time: number;
  date: string;
  jdate: string;
  usd_price: string;
  coin: {
    currency_code: string;
    en_name: string;
    fa_name: string;
  };
  title: string;
}

export const fetchCoins = async (page: number ,search?: string) => {
  const body = {
    page,
    limit: "9",
    search: search || "",
  };
  const res = await api.post("/coinlist/list", body);
//   console.log(res.data);

  return res.data;
};


export const fetchCoinsDetail = async (currency_code : string): Promise<Coin> => {
    const res = await api.post("/coinlist/list",{ currency_code})
    // console.log("Response from API:", res.data);
    return res.data.items[0]
}



export const fetchCoinChart = async (
  currency_code: string,
  period: string = "1m"
): Promise<ChartItem[]> => {
  const res = await api.post("/coinlist/chart", { currency_code, period });
  console.log("Chart API Response:", res.data);
  return res.data.items;
};


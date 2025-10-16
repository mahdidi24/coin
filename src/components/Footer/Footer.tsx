import React from "react";
import Image from "next/image";


function Footer() {
  return (
    <footer className="bg-[#1B2A4E] text-white p-5">
      <div className="container flex flex-col  sm:gap-[33px] lg:gap-[38px] xl:gap-[100px] sm:flex-row-reverse items-center mx-auto lg:text-[16px] text-[12px] lg:mt-5">
        <div className="justify-items-end">
          <img className="mb-3 md:w-[132px]" src="/logoL.png" alt="logo" />
          <br />
          <p className="text-right leading-7 lg:w-[350px] sm:w-[283px] ">
            راهکارهای پرداخت ری در سال 2009 فعالیت خود را در زمینه سیستم های
            پرداخت بین المللی با وبسایت wallet.ir آغاز کرد. ری پرداخت با نام
            تجاری MGY INVESTMENT LTD با شماره ثبت ۷۳۶۵۰۶۳ در کشور انگلستان به
            ثبت رسید و فعالیت رسمی آغاز نمود.
          </p>
        </div>
        <hr className="container mx-auto my-8 opacity-40 block sm:hidden" />
        <div className="flex justify-between items-center flex-row-reverse w-[100%]">
        <div className="flex flex-col text-right">
          <h3 className="font-bold lg:text-[20px] text-[14px] sm:mb-4 lg:mb-2">لینک های مرتبط</h3>
          <a className="hover:text-blue-500 sm:mt-4 lg:mb-2" href="">صفحه اصلی</a>
          <a className="hover:text-blue-500 sm:mt-4 lg:mb-2" href="">قیمت رمزارزها</a>
          <a className="hover:text-blue-500 sm:mt-4 lg:mb-2" href="">مقالات و وبلاگ</a>
          <a className="hover:text-blue-500 sm:mt-4" href="">درباره ما</a>
        </div>
        
          <div className="flex flex-col text-right sm:mt-10">
          <a className="hover:text-blue-500 sm:mt-4 lg:mb-2" href="">سوالات متداول</a>
          <a className="hover:text-blue-500 sm:mt-4 lg:mb-2" href="">شرایط و قوانین</a>
          <a className="hover:text-blue-500 sm:mt-4 lg:mb-2" href="">فرصت های شغلی</a>
          <a className="hover:text-blue-500 sm:mt-4 " href="">انجمن</a>
        </div>
        <div className="flex flex-col text-right">
          <h3 className="font-bold lg:text-[20px] text-[14px] sm:mb-4 lg:mb-2">تبادل ارز</h3>
          <a className="hover:text-blue-500 sm:mt-4 lg:mb-2" href="">خرید بیت کوین</a>
          <a className="hover:text-blue-500 sm:mt-4 lg:mb-2" href="">خرید اتریوم</a>
          <a className="hover:text-blue-500 sm:mt-4 lg:mb-2" href="">خرید ریپل</a>
          <a className="hover:text-blue-500 sm:mt-4 " href="">خرید سولانا</a>
        </div>
        <div className="md:flex flex-col text-right md:mt-10 hidden">
          <a className="hover:text-blue-500 md:mt-4 lg:mb-2" href="">خرید یواس دی کوین</a>
          <a className="hover:text-blue-500 md:mt-4 lg:mb-2" href="">خرید چین لینک</a>
          <a className="hover:text-blue-500 md:mt-4 lg:mb-2" href="">خرید دوج کوین</a>
          <a className="hover:text-blue-500 md:mt-4 " href="">خرید تتر</a>
        </div>
        </div>
        </div>
        <hr className="container mx-auto my-8 opacity-40" />
        <div className="container mx-auto">
        <div className="items-center  justify-between flex flex-col sm:flex-row">

          <div className="flex sm:justify-between gap-2 sm:gap-0 lg:h-[50px] lg:w-[360px] sm:w-[231px] sm:h-[32px]">
          <img className="crusor cursor-pointer hover:animate-pulse" src="/instagram.png" alt="" />
          <img className="crusor cursor-pointer hover:animate-pulse" src="/facebook.png" alt="" />
          <img className="crusor cursor-pointer hover:animate-pulse" src="/twiter.png" alt="" />
          <img className="crusor cursor-pointer hover:animate-pulse" src="/linkdin.png" alt="" />
          <img className="crusor cursor-pointer hover:animate-pulse" src="/youtube.png" alt="" />
        </div>
        <hr className="container mx-auto my-8 opacity-40 block sm:hidden" />
  
        <h3 className="font-bold text-2xl sm:text-right text-[12px] text-center lg:text-[18px]">تمامی حقوق این سرویس متعلق به مجموعه  ری پیمنت   است</h3>
        
        </div>
        </div>
    </footer>
  );
}

export default Footer;

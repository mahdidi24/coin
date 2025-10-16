"use client"
import React, { useState } from 'react'
import { ChevronDown, ChevronUp } from "lucide-react";

function Questions() {
    const [openId , setOpenId] = useState<number | null>(null)

     const questions = [
    {
      id: 1,
      ask: "رمز ارز چیست؟",
      answer:
        "لورم ایپسوم یا طرح‌نما (به انگلیسی: Lorem ipsum) به متنی آزمایشی و بی‌معنی در صنعت چاپ، صفحه‌آرایی و طراحی گرافیک گفته می‌شود. طراح گرافیک از این متن به عنوان عنصری از ترکیب بندی برای پر کردن صفحه و ارایه اولیه شکل ظاهری و کلی طرح سفارش گرفته شده استفاده می نماید، تا از نظر گرافی ...",
    },
    {
      id: 2,
      ask: "آیا می توانم با کارت بانکی بیت کوین بخرم؟",
      answer:
        "لورم ایپسوم یا طرح‌نما (به انگلیسی: Lorem ipsum) به متنی آزمایشی و بی‌معنی در صنعت چاپ، صفحه‌آرایی و طراحی گرافیک گفته می‌شود. طراح گرافیک از این متن به عنوان عنصری از ترکیب بندی برای پر کردن صفحه و ارایه اولیه شکل ظاهری و کلی طرح سفارش گرفته شده استفاده می نماید، تا از نظر گرافی ...",
    },
    {
      id: 3,
      ask: "چرا باید از والت استفاده کنم؟",
      answer:
        "لورم ایپسوم یا طرح‌نما (به انگلیسی: Lorem ipsum) به متنی آزمایشی و بی‌معنی در صنعت چاپ، صفحه‌آرایی و طراحی گرافیک گفته می‌شود. طراح گرافیک از این متن به عنوان عنصری از ترکیب بندی برای پر کردن صفحه و ارایه اولیه شکل ظاهری و کلی طرح سفارش گرفته شده استفاده می نماید، تا از نظر گرافی ...",
    },
  ];

  const questionHandle = (id:number)=>{
    setOpenId(openId === id ? null : id);
  }

  return (
    <div className='container mx-auto text-right'>
        <h3 className='font-bold text-[30px] mb-[50px] text-center lg:text-right'>سوالات متداول</h3>
      {questions.map((q)=>(
        <div key={q.id} className='border-1 border-[#F1F1F1] rounded-2xl lg:text-[18px] sm:text-[14px] text-[12px] mb-[15px] py-[20px] lg:py-[20px] px-3 cursor-pointer hover:shadow-[0px_4px_10px_0px_#0D1A8E14] transition duration-200' onClick={()=>questionHandle(q.id)}>
            <div className='flex justify-between flex-row-reverse items-center mb-5'>
                <p>{q.ask}</p>
                {openId === q.id ? <ChevronUp size={20}/> : <ChevronDown size={20}/>}
            </div>
            {openId === q.id && (
                <p>{q.answer}</p>
            )}
        </div>
      ))}


      <div className='bg-[#F8F9FA] w-[90%] mx-auto sm:w-[100%] flex sm:flex-row-reverse pb-5 flex-col-reverse text-center sm:text-right lg:pr-[108px] md:pr-[63px] sm:pl-[77px]  items-center rounded-2xl mt-[58px] mb-[90px] px-[44px] pt-[50px]'>
        <div className='p-6 sm:p-0'>
            <img src="/man.png" alt="" />
        </div>
        <div>
            <h4 className='font-bold lg:text-[28px] md:text-[20px] text-[16px] lg:mb-[43px] md:mb-[26px] mb-[17px]'>علاقه مند به خرید بیت کوین هستید؟</h4>
            <p className='lg:text-[22px] md:text-[16px] text-[12px] sm:pl-20 lg:leading-12 sm:leading-8 leading-6'>ما اینجا هستیم تا شما تجربه ای متفاوت از خرید و فروش بیت کوین داشته باشید.</p>
            <button className='bg-[#1652F0] text-white w-[182px] h-[47px] rounded-4xl px-5 py-2 mt-5 cursor-pointer hover:shadow-2xl transition duration-300'>اکنون شروع کنید</button>
        </div>
      </div>

    </div>
  )
}

export default Questions

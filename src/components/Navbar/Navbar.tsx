"use client";
import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";

function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="bg-neutral-200 p-4 shadow-xl">
      <div className="container mx-auto flex items-center space-x-reverse flex-row-reverse space-x-6 justify-between">
        <div className="flex flex-row-reverse gap-6 pr-2">
          <button
            className={`md:hidden block rounded border-2 w-[24px] items-center felx m-auto h-[24px] focus:outline-none justify-end active:`}
            onClick={() => {
              setOpen(!open);
            }}
          >
            ☰
          </button>
          {open && (
            <ul className="md:hidden mt-4 flex-col flex gap-4 items-end">
              <li className="hover:text-blue-600">
                <Link href="/">صفحه اصلی</Link>
              </li>
              <li className="hover:text-blue-600">
                <Link href="">قیمت رمزوارز</Link>
              </li>
              <li className="hover:text-blue-600">
                <Link href="">مقالات</Link>
              </li>
              <li className="hover:text-blue-600">
                <Link href="">تماس با ما</Link>
              </li>
              <li className="hover:text-blue-600">
                <Link href="">سایر</Link>
              </li>
            </ul>
          )}
          <img
            className="md:w-[109px] md:h-[53px] w-[57px] h-[27px]"
            src="/logo.png"
            alt="logo"
          />

          <ul className="hidden md:flex lg:gap-6 md:gap-4 flex-row-reverse items-center md:text-[14px] lg:text-[16px] text-center">
            <li className="hover:text-blue-600">
              <Link href="/">صفحه اصلی</Link>
            </li>
            <li className="hover:text-blue-600">
              <Link href="">قیمت رمزوارز</Link>
            </li>
            <li className="hover:text-blue-600">
              <Link href="">مقالات</Link>
            </li>
            <li className="hover:text-blue-600">
              <Link href="">تماس با ما</Link>
            </li>
            <li className="hover:text-blue-600 hidden lg:block">
              <Link href="">سایر</Link>
            </li>
          </ul>
        </div>

        <div className="space-x-6 flex-row-reverse flex items-center">
          <div className="flex flex-row-reverse items-center gap-1">
            <img className="hidden md:flex w-[16px] h-[16px] " src="/call.png" alt="" />

            <p className="lg:ml-3 md:ml-2 hidden md:flex md:text-[14px] ">
              09901234567
            </p>
          </div>

          <img src="/user.png" alt="" />
        </div>
      </div>
    </nav>
  );
}

export default Navbar;

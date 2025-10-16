"use client";
import React, { useState } from "react";

export interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

const Pagination : React.FC<PaginationProps> = ({
    currentPage,
    totalPages,
    onPageChange,
  }) => {

    const generatePagination= () => {
    const pages: (number | string)[] = [];
    const maxVisible = 2;

    if (totalPages <= 7) {
      for (let i = 1; i <= totalPages; i++) pages.push(i);
    } else {
      pages.push(1);

      if (currentPage > maxVisible + 2) pages.push("...");

      const start = Math.max(2, currentPage - maxVisible);
      const end = Math.min(totalPages - 1, currentPage + maxVisible);

      for (let i = start; i <= end; i++) {
        pages.push(i);
      }
      if (currentPage < totalPages - (maxVisible + 1)) pages.push("...");

      pages.push(totalPages);
    }

    return pages;
  };

  const pagination = generatePagination();

  return (
    
       <>
      <div className="container flex justify-center items-center mx-auto mt-10 mb-10">
        {pagination.map((p, i) =>
          p === "..." ? (
            <span key={i + p} className="px-2 text-gray-500">
              ...
            </span>
          ) : (
            <button
              key={p}
              onClick={() => onPageChange (p as number)}
              className={`rounded-[50%] w-10 h-10 cursor-pointer mx-1 ${
                p === currentPage ? "bg-blue-600 text-white" : "bg-[#EEF2F5]"
              }`}
            >
              {p}
            </button>
          )
        )}
      </div>
    </>

  )
}

export default Pagination

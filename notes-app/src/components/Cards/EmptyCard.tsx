import React from "react";
import { GiNotebook } from "react-icons/gi";
import { LuFileQuestion } from "react-icons/lu";

interface EmptyCardProps {
  isSearch: boolean;
}
const EmptyCard = ({ isSearch }: EmptyCardProps) => {
  return (
    <div className="flex flex-col items-center justify-center mt-20">
      {isSearch?<LuFileQuestion className="w-60 h-60 rotate-12"  />:<GiNotebook className="w-60 h-60" />}
      {isSearch ? (
       <p className="w-1/2 text-lg font-medium text-slate-700 text-center leading-7 mt-5">
          No notes found matching your search. <br /> Check your spelling?
        </p>
      ) : (
         <p className="w-1/2 text-lg font-medium text-slate-700 text-center leading-7 mt-5">
          No notes start writing. <br /> Click the <b className="text-2xl">+</b>
          button to start
        </p>
      )}
    </div>
  );
};

export default EmptyCard;

import React, { useEffect } from "react";
import { FiEdit } from "react-icons/fi";
import { LuCheck } from "react-icons/lu";
import { MdDeleteOutline } from "react-icons/md";

export interface ToastType {
  isShown: boolean;
  message: string;
  type: "add" | "edit" | "delete";
}

interface ToastProps extends ToastType {
  onClose: (type:"edit"|"add"|"delete",message:string|null) => void;
}

export const Toast = ({ isShown, message, type, onClose }: ToastProps) => {
  useEffect(() => {
    const timeOutId=setTimeout(() => {
      onClose(type,message);
    }, 800);
  
    return () => {
      clearTimeout(timeOutId);
    }
  }, [onClose])
  
  const typeConfig = {
    add: {
      bg: "bg-green-50",
      border: "after:bg-green-500",
      icon: <LuCheck className="text-xl text-green-500" />
    },
    edit: {
      bg: "bg-blue-50",
      border: "after:bg-blue-500",
      icon: <FiEdit className="text-xl text-blue-500" />
    },
    delete: {
      bg: "bg-red-50",
      border: "after:bg-red-500",
      icon: <MdDeleteOutline className="text-xl text-red-500" />
    }
  };
  return (
    <div className={`absolute top-20 right-6 transition-all duration-500 ${isShown ? "opacity-100":"opacity-0"}`}>
      <div
        className={`min-w-52 bg-white shadow-2xl border border-slate-200 rounded-md after:w-[5px] after:h-full ${typeConfig[type].border} after:absolute after:left-0 after:top-0 after:rounded-l-lg`}
      >
        <div className="flex items-center gap-3 py-2 px-4">
          <div
            className={`w-10 h-10 flex items-center justify-center rounded-full ${typeConfig[type].bg}`}
          >
             {typeConfig[type].icon}
          </div>
          <p className="text-sm text-slate-800">{message}</p>
        </div>
      </div>
    </div>
  );
};

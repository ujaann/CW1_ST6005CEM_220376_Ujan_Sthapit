import React, { useState } from "react";
import { FaEye, FaEyeSlash } from "react-icons/fa";

interface PasswordProp {
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  placeholder: string | undefined;
}

const PasswordInput = ({value,
onChange,
placeholder}: PasswordProp) => {
  const [isShowPassword, setIsShowPassword] = useState(false);
  const toggleShowPassword = () => {
    setIsShowPassword(!isShowPassword);
  };

  return (
    <div className=" flex justify-between items-center bg-transparent border-[1.5px] border-slate-400 px-5 rounded mb-3">
      <input
        className="w-full text-sm bg-transparent py-3 mr-3 rounded outline-none"
        onChange={onChange}
        value={value}
        placeholder={placeholder || "Password"}
        type={isShowPassword ? "text" : "password"}
      />
      {isShowPassword ? (
        <FaEye
          size={22}
          className="text-primary cursor-pointer"
          onClick={toggleShowPassword}
        />
      ) : (
        <FaEyeSlash
          size={22}
          className="text-slate-400 cursor-pointer"
          onClick={toggleShowPassword}
        />
      )}
    </div>
  );
};

export default PasswordInput;

import React, { type ChangeEvent } from "react";
import { FaMagnifyingGlass } from "react-icons/fa6";
import { IoMdClose } from "react-icons/io";

interface SearchBarProps {
  value: string;
  onChange: (e: ChangeEvent<HTMLInputElement>) => void;
  handleSearch: () => void;
  onClearSearch: () => void;
}
const SearchBar = ({
  value,
  onChange,
  handleSearch,
  onClearSearch,
}: SearchBarProps) => {
  return (
    <div className="w-80 flex items-center px-4 bg-slate-100 rounded-md">
      <input
        value={value}
        onChange={onChange}
        type="text"
        placeholder="Search Notes"
        className="w-full text-xs bg-transparent py-3 outline-none"
      />
      {value && (
        <IoMdClose
          onClick={onClearSearch}
          className=" text-xl text-slate-400 mr-3 cursor-pointer hover:text-black"
        />
      )}
      <FaMagnifyingGlass
        onClick={handleSearch}
        className="text-slate-400 cursor-pointer hover:text-black"
      />
    </div>
  );
};

export default SearchBar;

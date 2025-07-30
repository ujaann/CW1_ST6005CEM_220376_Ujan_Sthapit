import React, { useState, type ChangeEvent, type Dispatch, type KeyboardEvent } from "react";
import { MdAdd, MdClose } from "react-icons/md";
interface TagProp {
  tags: string[];
  setTags: Dispatch<React.SetStateAction<string[]>>
}

const TagInput = ({ tags, setTags }: TagProp) => {
  const [inputValue, setInputValue] = useState("");
  const handleInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    setInputValue(e.target.value);
  };

  const addNewTag = () => {
    if (tags.includes(inputValue.trim())) {
      return;
    }
    if (inputValue.trim() !== "") {
      setTags([...tags, inputValue.trim()]);
      setInputValue("");
    }
  };
  const handleRemoveTag = (index:number) => {
    
    if (index<0||index>tags.length) {
      return;
    }
    setTags(tags.filter((_, i) => i !== index));

    
    
  };
  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      addNewTag();
    }
  };
  return (
    <div>
        {tags.length>0 && <div className="flex items-center gap-2 flex-wrap mt-2">
        {tags.map((tag, index) => (
          <span key={index} className="flex items-center gap-2 text-sm text-slate-900 bg-slate-100 px-3 py-1 rounded">
            # {tag}
            <button className="cursor-pointer" onClick={()=>handleRemoveTag(index)}>
              <MdClose />
            </button>
          </span>
        ))}
      </div>}
      <div className="flex items-center gap-4 mt-3">
        <input
          onChange={handleInputChange}
          onKeyDown={handleKeyDown}
          value={inputValue}
          type="text"
          placeholder="Add tags"
          className="text-sm bg-transparent border px-3 py-2 rounded outline-none"
        />
        <button
          className="w-8 h-8 flex items-center justify-center rounded border border-primary hover:bg-blue-700"
          onClick={() => addNewTag()}
        >
          <MdAdd className="text-2xl text-primary hover:text-white cursor-pointer" />
        </button>
      </div>
    </div>
  );
};

export default TagInput;

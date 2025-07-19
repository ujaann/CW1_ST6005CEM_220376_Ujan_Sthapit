import React, { useState } from "react";
import TagInput from "../../components/Input/TagInput";
import { MdClose } from "react-icons/md";

interface AddEditNotesProp {
  type:"add"|"edit"
  onCloseCallback: () => void;
}

const AddEditNotes = ({ onCloseCallback,type }: AddEditNotesProp) => {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [tags, setTags] = useState<string[]>([]);
  const [error, setError] = useState<string | null>(null);

  const addNote=async () => {
    
  }

  const editNote=async () => {
   
  }

  const handleAddNote = () => {
    if (!title) {
      setError("Pleas enter the title");
      return;
    }
    if (!content) {
      setError("Pleas enter the content");
      return;
    }
    setError(null);
    if (type==="add") {
      addNote();
    }else{
      editNote();
    }
  };
  return (
    <div className="relative">
      <button
        onClick={onCloseCallback}
        className="w-10 h-10 rounded-full flex items-center justify-center absolute -top-3 -right-3 hover:bg-slate-100 cursor-pointer"
      >
        <MdClose className="text-xl text-slate-400" />
      </button>
      <div className="flex flex-col gap-2">
        <label className="input-label">TITLE</label>
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          type="text"
          className="text-2xl text-slate-900 outline-none"
          placeholder="Go to gym at 5"
        />
      </div>
      <div className="flex flex-col gap-2 mt-4">
        <label className="input-label">CONTENT</label>
        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          className="text-sm text-slate-950 outline-none bg-slate-50 p-2 rounded"
          placeholder="Content"
          rows={10}
        ></textarea>
      </div>
      <div className="mt-3">
        <label className="input-label">TAGS</label>
        <TagInput tags={tags} setTags={setTags} />
      </div>
      {error && <p className="text-red-500 text-xs pt-4">{error}</p>}
      <button onClick={()=>handleAddNote()} className="btn-primary font-medium mt-5 p-3">
      ADD
      </button>
    </div>
  );
};

export default AddEditNotes;

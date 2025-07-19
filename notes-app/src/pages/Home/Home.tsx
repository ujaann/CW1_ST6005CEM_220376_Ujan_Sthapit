import React, { useState } from "react";

import Navbar from "../../components/Navbar/Navbar";
import NoteCard from "../../components/Cards/NoteCard";
import { MdAdd } from "react-icons/md";
import AddEditNotes from "./AddEditNotes";
import Modal from "react-modal";

type ModalState = {
  isShown: boolean;
  type: "add" | "edit" ; // add more modal types as needed
  data: string | null;
};

const Home = () => {
  const [openAddEditModal, setOpenAddEditModal] = useState<ModalState>({
    isShown: false,
    type: "add",
    data: null,
  });
  console.log(openAddEditModal.isShown);
  
  return (
    <>
      <Navbar />
      <div className="container mx-auto px-3">
        <div className="grid grid-cols-3 gap-4 mt-8">
          <NoteCard
            title={"Meeting on 7th april"}
            date={new Date()}
            content={"Meeting on 7th april"}
            tags={["#meeting", "#john"]}
            isPinned={false}
            onEdit={() => {
              console.log("edit");
            }}
            onDelete={() => {
              console.log("delete");
            }}
            onPinNote={() => {
              console.log("pin");
            }}
          />
        </div>
        <button
          className="w-16 h-16 flex items-center justify-center rounded-2xl bg-primary hover:bg-blue-700 absolute right-10 bottom-10"
          onClick={() => {
            setOpenAddEditModal(prev=>({
            ...prev,
            isShown:true
          }))}}
        >
          <MdAdd className="text-3xl text-white" />
        </button>
        <Modal
          isOpen={openAddEditModal.isShown}
          onRequestClose={() => {}}
          style={{
            overlay: {
              backgroundColor: "rgba(0,0,0,0.2)",
            },
          }}
          className="w-2/5 max-h-3/4 bg-white rounded-md mx-auto mt-14 p-5 overflow-auto"
        >

        <AddEditNotes onCloseCallback={() => setOpenAddEditModal(prev => ({
            ...prev,
            isShown: false
          }))} type={openAddEditModal.type}/>
        </Modal>
      </div>
    </>
  );
};

export default Home;

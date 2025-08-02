import  { useEffect, useState } from "react";

import Navbar from "../../components/Navbar/Navbar";
import NoteCard from "../../components/Cards/NoteCard";
import { MdAdd } from "react-icons/md";
import AddEditNotes from "./AddEditNotes";
import Modal from "react-modal";
import { useNavigate } from "react-router-dom";

import axiosInstance from "../../utils/axiosInstance";
import type { UserApiResponse, UserProfile } from "./user_reponse";
import { normalizeError } from "../../utils/error_type_guard";
import type {
  AllNotesSuccessResponse,
  DeleteNoteSuccessResponse,
  GetAllNotesApiResponse,
  Note,
  NoteSuccessResponse,
} from "./notes_response";
import { Toast, type ToastType } from "../../components/Toasts/Toast";
import EmptyCard from "../../components/Cards/EmptyCard";
import { useAuth } from "../../utils/auth_context";

type ModalState = {
  isShown: boolean;
  type: "add" | "edit"; // add more modal types as needed
  data: Note | null;
};

const Home = () => {
  const [openAddEditModal, setOpenAddEditModal] = useState<ModalState>({
    isShown: false,
    type: "add",
    data: null,
  });

  const [showToastMsg, setShowToastMsg] = useState<ToastType>({
    isShown: false,
    message: "",
    type: "add",
  });

  const handleCloseToast = (
    type: "add" | "edit" | "delete",
    message: string | null
  ) => {
    setShowToastMsg({
      isShown: false,
      message: message ?? "",
      type,
    });
  };
  const showToastMessage = (
    message: string,
    type: "add" | "edit" | "delete"
  ) => {
    setShowToastMsg({
      isShown: true,
      message,
      type,
    });
  };
  const [userInfo, setUserInfo] = useState<UserProfile | null>(null);
  const [allNotes, setAllNotes] = useState<Note[] | null>(null);
  const [isSearch, setIsSearch] = useState(false);
  const navigate = useNavigate();
  const {isAuthenticated}=useAuth();

  useEffect(() => {
    
    if (!isAuthenticated ) {
      navigate('/login');
    }
  }, [isAuthenticated,navigate]);
  

  const handleAddNote = (newNote: Note) => {
    setAllNotes((prev) => (prev ? [...prev, newNote] : [newNote]));
    showToastMessage("Note Added Successfully", "add");
  };

  // Update existing note (handles null state)
  const handleUpdateNote = (updatedNote: Note, moveToTop: boolean = false) => {
    setAllNotes((prev) => {
      if (!prev) return null;
      if (moveToTop) {
        // 1. Filter out the updated note
        const otherNotes = prev.filter((n) => n._id !== updatedNote._id);
        // 2. Put the updated note at the beginning
        return [updatedNote, ...otherNotes];
      } else {
        // Original behavior - just update in place
        return prev.map((n) => (n._id === updatedNote._id ? updatedNote : n));
      }
    });
    showToastMessage("Note Updated Successfully", "edit");
  };

  const updateIsPinned = async (note: Note) => {
    try {
      const response = await axiosInstance.put<NoteSuccessResponse>(
        `/api/note/update-note-pinned/${note?._id}`,
        {
          isPinned: !note.isPinned,
        }
      );
      if (!response.data.error) {
        handleUpdateNote(response.data.note,true);
      }
      // else {
      //   setError(response.data.message);
      // }
    } catch (error) {
      // Clean error handling with normalized errors
      // const normalizedError = normalizeError(error);

      // Optional: Log detailed error for debugging
      // console.error("Add error:", {
      //   message: normalizedError.message,
      //   statusCode: normalizedError.statusCode,
      // });
    }
  };

  // Delete note (handles null state)
  const handleDeleteNote = (noteId: string) => {
    setAllNotes((prev) => prev?.filter((n) => n._id !== noteId) ?? null);
    showToastMessage("Note Deleted Successfully", "delete");
  };

  const deleteNote = async (note: Note) => {
    try {
      const response = await axiosInstance.delete<DeleteNoteSuccessResponse>(
        `/api/note/delete-note/${note._id}`
      );

      if (!response.data.error) {
        handleDeleteNote(note._id);
      } else {
        // console.error(response.data.message);
      }
    } catch (error) {
      // Clean error handling with normalized errors
      // const normalizedError = normalizeError(error);

      // Optional: Log detailed error for debugging
      // console.error("Add error:", {
      //   message: normalizedError.message,
      //   statusCode: normalizedError.statusCode,
      // });
    }
  };

  //getUser
  const getUserInfo = async () => {
    try {
      const response = await axiosInstance.get<UserApiResponse>(
        "/api/user/get-user"
      );
      if (!response.data.error) {
        setUserInfo(response.data.user);
      }
    } catch (error) {
      const normalizedError = normalizeError(error);
      if (normalizedError.statusCode === 401) {
        localStorage.clear();
        //if user unauthorized then logout immediately
        navigate("/login");
      }
      // console.error("Server error:", {
      //   message: normalizedError.message,
      //   statusCode: normalizedError.statusCode,
      // });
    }
  };

  //getUser
  const getUserNotes = async () => {
    try {
      const response = await axiosInstance.get<GetAllNotesApiResponse>(
        "/api/note/get-all-notes"
      );
      if (!response.data.error) {
        setAllNotes(response.data.notes);
      }
    } catch (error) {
      const normalizedError = normalizeError(error);
      if (normalizedError.statusCode === 401) {
        localStorage.clear();
        //if user unauthorized then logout immediately
        navigate("/login");
      }
      // console.error("Server error:", {
      //   message: normalizedError.message,
      //   statusCode: normalizedError.statusCode,
      // });
    }
  };

  const onSearchNote = async (query: string) => {
    try {
      const response = await axiosInstance.get<AllNotesSuccessResponse>(
        "/api/note/search-notes",
        {
          params: { query },
        }
      );
      if (!response.data.error) {
        setAllNotes(response.data.notes);
        setIsSearch(true);
      }
    } catch (error) {
      const normalizedError = normalizeError(error);
      if (normalizedError.statusCode === 401) {
        localStorage.clear();
        //if user unauthorized then logout immediately
        navigate("/login");
      }
      // console.error("Server error:", {
      //   message: normalizedError.message,
      //   statusCode: normalizedError.statusCode,
      // });
    }
  };
  const handleClearSearch = async () => {
    getUserNotes();
    setIsSearch(false);
  };

  useEffect(() => {
    getUserInfo();
    getUserNotes();

    return () => {};
  }, []);

  return (
    <>
      <Navbar
        userInfo={userInfo}
        onSearchNote={onSearchNote}
        handleClearSearch={handleClearSearch}
      />
      <div className="container mx-auto px-3">
        {allNotes && allNotes?.length > 0 ? (
          <div className="grid grid-cols-3 gap-4 mt-8">
            {allNotes?.map((note) => (
              <NoteCard
                key={note._id}
                title={note.title}
                date={new Date(note.createdOn)} // Convert string to Date
                content={note.content}
                tags={note.tags || []} // Handle undefined tags
                isPinned={note.isPinned || false} // Handle undefined isPinned
                onEdit={() => {
                  setOpenAddEditModal({
                    data: note,
                    isShown: true,
                    type: "edit",
                  });
                }}
                onDelete={() => {
                  deleteNote(note);
                }}
                onPinNote={() => {
                  updateIsPinned(note);
                }}
                // onEdit={() => handleEdit(note)}
                // onDelete={() => handleDelete(note)}
                // onPinNote={() => handlePinNote(note)}
              />
            ))}
          </div>
        ) : (
          <EmptyCard isSearch={isSearch} />
        )}

        <button
          className="w-16 h-16 flex items-center justify-center rounded-2xl bg-primary hover:bg-blue-700 absolute right-10 bottom-10"
          onClick={() => {
            setOpenAddEditModal({
              data:null,
              type:"add",
              isShown: true,
            });
          }}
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
          className="w-2/5 max-h-3/4 bg-white rounded-md mx-auto mt-20 p-5 overflow-auto"
        >
          <AddEditNotes
            onCloseCallback={() =>
              setOpenAddEditModal((prev) => ({
                ...prev,
                isShown: false,
              }))
            }
            onAddCallback={handleAddNote}
            onEditCallback={handleUpdateNote}
            type={openAddEditModal.type}
            noteData={openAddEditModal.data}
          />
        </Modal>
        <Toast
          isShown={showToastMsg.isShown}
          message={showToastMsg.message}
          type={showToastMsg.type}
          onClose={handleCloseToast}
        />
      </div>
    </>
  );
};

export default Home;

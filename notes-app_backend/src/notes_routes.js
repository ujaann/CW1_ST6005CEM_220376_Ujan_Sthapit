const express=require("express");
const { authenticateToken } = require("./utils/utilities");
const router=express.Router();
const {addNote, editNote, getUserNotes, deleteNote, pinNote, searchNote}=require("./controllers/note_controller");


router.post("/add-note",authenticateToken,addNote);
router.put("/edit-note/:noteId",authenticateToken,editNote);
router.get("/get-all-notes",authenticateToken,getUserNotes);
router.delete("/delete-note/:noteId",authenticateToken,deleteNote);
router.get("/search-notes",authenticateToken,searchNote);


router.put("/update-note-pinned/:noteId",authenticateToken,pinNote);
// router.post("/login",loginUser);

module.exports=router;

const Note = require("../models/note_model");

const jwt = require("jsonwebtoken");


const addNote = async (req, res) => {
    const { title, content, tags } = req.body;
    const { user } = req.user;

    if (!title) {
        return res.status(400).json({
            error: true,
            message: "Title is required"
        });
    }
    if (!content) {
        return res.status(400).json({
            error: true,
            message: "Content is required"
        });
    }
    try {
        const note = new Note({
            title,
            content,
            tags: tags || [],
            userId: user._id,
        });
        await note.save();
        return res.json({
            error: false,
            note, message: "Note added successfully",
        });
    } catch (error) {
        console.error(error);
        return res.status(500).json({
            error: true,
            message: "Internal server Error",
        });
    }
};

const editNote = async (req, res) => {
    const noteId = req.params.noteId;
    const { title, content, tags, isPinned } = req.body;
    const { user } = req.user;

    if (!title && !content && !tags) {
        return res.status(400).json({
            error: true,
            message: "No changes provided"
        });
    }

    try {
        const note = await Note.findOne({ _id: noteId, userId: user._id });
        if (title)
            note.title = title;
        if (content)
            note.content = content;
        if (tags)
            note.tags = tags;
        if (isPinned)
            note.isPinned = isPinned;


        await note.save();
        return res.json({
            error: false,
            note, message: "Note edited successfully",
        });
    } catch (error) {
        console.error(error);
        return res.status(500).json({
            error: true,
            message: "Internal server Error",
        });
    }
};

const pinNote = async (req, res) => {
    const noteId = req.params.noteId;
    const { isPinned } = req.body;
    const { user } = req.user;

    if (isPinned == undefined) {
        return res.status(400).json({
            error: true,
            message: "No changes provided"
        });
    }

    try {
        const note = await Note.findOne({ _id: noteId, userId: user._id });
        note.isPinned = isPinned;
        await note.save();
        return res.json({
            error: false,
            note, message: "Note edited successfully",
        });
    } catch (error) {
        console.error(error);
        return res.status(500).json({
            error: true,
            message: "Internal server Error",
        });
    }
};

const getUserNotes = async (req, res) => {
    const { user } = req.user;

    try {
        const notes = await Note.find({ userId: user._id })
            .sort({ isPinned: -1 });

        return res.json({
            error: false,
            notes, message: "All notes are retrieved successfully",
        });
    } catch (error) {
        console.error(error);
        return res.status(500).json({
            error: true,
            message: "Internal server Error",
        });
    }
};

const deleteNote = async (req, res) => {
    const { user } = req.user;
    const noteId = req.params.noteId;

    try {
        const note = await Note.findOne({ _id: noteId, userId: user._id });
        if (!note) {
            return res.status(404).json({
                error: true,
                message: "Note not found",
            });
        }
        await note.deleteOne();

        return res.json({
            error: false,
            message: "Note deleted successfully",
        });
    } catch (error) {
        console.error(error);
        return res.status(500).json({
            error: true,
            message: "Internal server Error",
        });
    }
};

module.exports = { addNote, editNote, getUserNotes, deleteNote, pinNote }